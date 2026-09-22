import { InfiniteSlider } from "@/components/infinite-slider";

type Props = {
  label?: string;
  title?: string;
  subtitle?: string;
  techs: string[];
};

export default function TechMarquee({
  label = "Technology",
  title = "Our Tech Stack",
  subtitle = "We choose tools based on project needs — not trends. Every technology in our stack is battle-tested in production.",
  techs,
}: Props) {
  const mid = Math.ceil(techs.length / 2);
  const row1 = techs.slice(0, mid);
  const row2 = techs.slice(mid);

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-10">
        <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          {label}
        </span>
        <h2 className="text-2xl md:text-4xl font-bold text-[#E30A5C] mt-2 mb-4">{title}</h2>
        <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">{subtitle}</p>
      </div>

      <div className="bg-gradient-to-r from-[#E30A5C] to-purple-600 py-8 md:py-10">
        <div className="flex flex-col gap-4">
          <InfiniteSlider speed={40} speedOnHover={15} gap={16}>
            {row1.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-white/15 backdrop-blur-sm text-white font-semibold px-5 py-2.5 text-sm whitespace-nowrap border border-white/20"
              >
                {tech}
              </span>
            ))}
          </InfiniteSlider>
          {row2.length > 0 && (
            <InfiniteSlider speed={40} speedOnHover={15} gap={16} reverse>
              {row2.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white/15 backdrop-blur-sm text-white font-semibold px-5 py-2.5 text-sm whitespace-nowrap border border-white/20"
                >
                  {tech}
                </span>
              ))}
            </InfiniteSlider>
          )}
        </div>
      </div>
    </section>
  );
}
