const STATS = [
  { value: "400+", label: "Solutions Delivered" },
  { value: "20M+", label: "People Impacted" },
  { value: "20+", label: "Countries Centered" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function ImpactsBar() {
  return (
    <section className="bg-gradient-to-r from-[#EA0B60] to-purple-600 py-8 md:py-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <div className="text-2xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-xs md:text-sm text-white/80">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
