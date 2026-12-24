import { FOCUS_AREAS } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="border-b border-white/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
          <div>
            <p className="font-mono text-[12px] text-[#d97aa5]">01. About</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[#f2f2f4] [text-wrap:balance]">
              Curious mind. <span className="text-[#8a8d96]">Builder by nature.</span>
            </h2>
          </div>

          <div>
            <p className="max-w-[62ch] text-[16px] leading-[1.8] text-[#b5b7bf] md:text-[17px]">
              I’m Sitij Biswal, a B.Tech Computer Science Engineering student specialising in
              Artificial Intelligence and Machine Learning at Centurion University. I enjoy using
              Python, Kotlin, and practical machine learning pipelines to turn everyday problems
              into useful, reliable digital products.
            </p>

            <div className="mt-10 divide-y divide-white/10 border-t border-white/10">
              {FOCUS_AREAS.map((area) => (
                <div
                  key={area.index}
                  className="grid gap-2 py-6 sm:grid-cols-[44px_0.42fr_0.58fr] sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-[12px] tabular-nums text-[#8a8d96]">
                    {area.index}
                  </span>
                  <h3 className="text-[16px] font-semibold text-[#f2f2f4]">{area.title}</h3>
                  <p className="text-[14px] leading-[1.7] text-[#9fa2ac]">{area.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
