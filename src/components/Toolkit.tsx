import { TOOLKIT_GROUPS } from '../data/portfolioData';

export function Toolkit() {
  return (
    <section id="toolkit" className="border-b border-white/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[12px] text-[#d97aa5]">02. Toolkit</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[#f2f2f4] [text-wrap:balance]">
              Learning by <span className="text-[#8a8d96]">making.</span>
            </h2>
          </div>
          <p className="max-w-[36ch] text-[15px] leading-[1.7] text-[#9fa2ac]">
            A practical stack focused on data, computer vision, language models, and shipping
            real software.
          </p>
        </div>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {TOOLKIT_GROUPS.map((group) => (
            <div
              key={group.index}
              className="grid gap-4 py-7 transition-colors duration-200 hover:bg-white/[0.015] md:grid-cols-[52px_0.34fr_0.66fr] md:items-baseline md:gap-8 md:px-2"
            >
              <span className="font-mono text-[12px] tabular-nums text-[#8a8d96]">
                {group.index}
              </span>

              <div>
                <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#f2f2f4] md:text-[22px]">
                  {group.area}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#8a8d96]">{group.summary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-[#d5d7df] md:justify-end">
                {group.items.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < group.items.length - 1 && (
                      <span aria-hidden="true" className="text-[#565963]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
