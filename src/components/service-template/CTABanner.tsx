import Link from "@/shims/next-link";
import { Award, Sparkles, Zap, TrendingUp } from "lucide-react";

const BADGES = [
  { icon: Award, label: "Pixel-Perfect Designs" },
  { icon: Sparkles, label: "AI-Powered Solutions" },
  { icon: Zap, label: "High-Performance Web Apps" },
  { icon: TrendingUp, label: "Result Driven Marketing" },
];

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#E30A5C] via-[#c8094f] to-purple-700 py-14 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-5 max-w-xl">
            Build Digital Solutions That Drive Real Growth
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="bg-white text-[#E30A5C] font-bold rounded-full px-6 py-3 hover:bg-white/90 transition-colors"
            >
              Our Services
            </Link>
            <Link
              href="/projects"
              className="border-2 border-white text-white font-bold rounded-full px-6 py-3 hover:bg-white/10 transition-colors"
            >
              Our Portfolio
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {BADGES.map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 text-white">
              <badge.icon className="w-5 h-5 shrink-0" strokeWidth={1.75} />
              <span className="text-xs md:text-sm font-semibold">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
