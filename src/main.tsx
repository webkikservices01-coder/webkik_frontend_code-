import React from "react";
import ReactDOM from "react-dom/client";
import { MotionGlobalConfig } from "framer-motion";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./app/globals.css";

// While the static (prerendered) page is on screen, and while the snapshot itself is being taken, skip
// entry animations so the live React tree appears in its final state: no fade-in replay on the swap.
if (window.__PRERENDER__ || document.getElementById("prerender")) MotionGlobalConfig.skipAnimations = true;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
