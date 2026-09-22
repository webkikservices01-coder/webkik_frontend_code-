import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
  },
  optimizeDeps: {
    // Only scan the real app entry (stray .html files in /public and the repo root made the scanner error out)
    entries: ["index.html"],
    // Vite's cold-start crawler follows every dynamic import() too (so lazy routes don't cause a
    // disruptive re-optimize later), which means it was esbuild-bundling three.js + @react-three/fiber,
    // @splinetool's 3D runtime, react-pdf/pdfjs and cobe before serving even the first request — these
    // are only reached from the LavaLamp hero background, /companyprofile and the globe in Feature.tsx.
    // Measured: this made the very first page load take 2+ minutes. Excluding them here skips
    // pre-bundling entirely; they're real ESM packages, so Vite serves them natively and untouched
    // routes never pay for them. Each one only gets pulled in (and briefly re-optimized) the first time
    // its specific page is actually opened.
    exclude: ["three", "@react-three/fiber", "@react-three/drei", "cobe", "@splinetool/react-spline", "@splinetool/runtime", "react-pdf"],
  },
  build: {
    outDir: "dist",
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          // NOTE: no "vendor-three" group. Forcing three.js into a named chunk made shared helpers
          // (lucide icons etc.) import it, so it was modulepreloaded on every page. It now stays in
          // the lazy LavaLamp chunk and loads only when the hero background is actually shown.
          "vendor-motion": ["framer-motion", "motion", "gsap"],
          "vendor-react": ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
});
