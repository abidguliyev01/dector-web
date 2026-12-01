import { SITE_CONTENT } from "@/data/content";

export function RoadmapSection() {
  const { roadmap } = SITE_CONTENT;

  return (
    <section
      id="roadmap"
      aria-label="Platform Roadmap"
      className="border-t border-[#1F1F1F] bg-black py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#1F1F1F] pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#6B6B6B]">
              {roadmap.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
              {roadmap.title}
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B]">
            {roadmap.disclaimer}
          </span>
        </div>

        {/* Horizontal Timeline */}
        <div className="relative">
          {/* Connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-[19px] right-0 left-0 hidden h-px bg-[#1F1F1F] lg:block"
          />

          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.milestones.map((item) => (
              <li key={item.id} className="relative flex flex-col">
                {/* Timeline node dot */}
                <div className="mb-5 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 flex h-10 w-10 items-center justify-center border bg-black ${
                      item.current ? "border-[#FF2D2D]" : "border-[#1F1F1F]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        item.current
                          ? "animate-pulse-signal bg-[#FF2D2D]"
                          : "bg-[#6B6B6B]"
                      }`}
                    />
                  </span>

                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6B6B]">
                    {item.phase}
                  </span>
                </div>

                {item.tag && (
                  <span
                    className={`mb-2 inline-block w-fit border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] ${
                      item.current
                        ? "border-[#FF2D2D]/70 bg-[#FF2D2D]/10 text-[#FF2D2D]"
                        : "border-[#1F1F1F] bg-[#0A0A0A] text-[#A1A1A1]"
                    }`}
                  >
                    {item.tag}
                  </span>
                )}

                <h3 className="text-lg font-medium text-white">{item.label}</h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#A1A1A1]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
