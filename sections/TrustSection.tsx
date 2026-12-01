import { SITE_CONTENT } from "@/data/content";

export function TrustSection() {
  const { trust } = SITE_CONTENT;

  return (
    <section
      id="trust"
      aria-label="Human-in-the-Loop Governance"
      className="relative border-t border-[#1F1F1F] bg-black py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#6B6B6B]">
            {trust.eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {trust.headline}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
            {trust.subtitle}
          </p>
        </div>

        {/* Horizontal 5-Step Pipeline with Animated Dashes */}
        <div className="mt-14 border border-[#1F1F1F] bg-[#0A0A0A]/50 p-6 sm:p-8">
          <div className="flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center lg:gap-0">
            {trust.pipeline.map((step, index) => {
              const isFinal = index === trust.pipeline.length - 1;
              return (
                <div
                  key={step}
                  className="flex flex-1 flex-col items-stretch lg:flex-row lg:items-center"
                >
                  <div
                    className={`relative flex flex-1 flex-col justify-between border px-4 py-4 font-mono ${
                      isFinal
                        ? "border-[#FF2D2D] bg-[#FF2D2D]/12 text-white signal-glow"
                        : "border-[#1F1F1F] bg-black text-[#A1A1A1]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[9.5px] uppercase tracking-[0.18em]">
                      <span className={isFinal ? "text-[#FF2D2D]" : "text-[#6B6B6B]"}>
                        0{index + 1}
                      </span>
                      {isFinal && (
                        <span
                          aria-hidden="true"
                          className="animate-pulse-signal h-1.5 w-1.5 rounded-full bg-[#FF2D2D]"
                        />
                      )}
                    </div>
                    <span
                      className={`mt-2.5 text-xs uppercase tracking-[0.14em] ${
                        isFinal ? "font-semibold text-white" : "text-white"
                      }`}
                    >
                      {step}
                    </span>
                  </div>

                  {/* Animated dashed connector between steps */}
                  {!isFinal && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center py-2 lg:w-10 lg:shrink-0 lg:py-0"
                    >
                      <svg
                        viewBox="0 0 40 12"
                        className="hidden h-3 w-10 lg:block"
                      >
                        <line
                          x1="0"
                          y1="6"
                          x2="34"
                          y2="6"
                          stroke={
                            index === trust.pipeline.length - 2
                              ? "#FF2D2D"
                              : "#6B6B6B"
                          }
                          strokeWidth="1.2"
                          strokeDasharray="4 4"
                          className="animate-dash-flow"
                        />
                        <path
                          d="M32 3L38 6L32 9"
                          fill="none"
                          stroke={
                            index === trust.pipeline.length - 2
                              ? "#FF2D2D"
                              : "#6B6B6B"
                          }
                          strokeWidth="1.2"
                        />
                      </svg>
                      <div
                        className={`h-5 w-px border-l border-dashed lg:hidden ${
                          index === trust.pipeline.length - 2
                            ? "border-[#FF2D2D]"
                            : "border-[#6B6B6B]"
                        }`}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Three Serious Governance Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-[#1F1F1F] bg-[#1F1F1F] md:grid-cols-3">
          {trust.pillars.map((pillar) => (
            <div key={pillar.id} className="bg-black p-6 sm:p-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6B6B]">
                {pillar.code} {"//"} SAFEGUARD
              </span>
              <h3 className="mt-3 text-lg font-medium tracking-[-0.02em] text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
