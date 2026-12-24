import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HERO_FACTS, PROFILE } from '../data/portfolioData';

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-[104px] pb-0 md:pt-[118px]"
      style={{
        background:
          'radial-gradient(ellipse 65% 55% at 68% 36%, #201c24 0%, #101116 42%, #08090b 78%)',
      }}
    >
      {/* Subtle architectural grid echoing the original hero */}
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Left column: Clear editorial hierarchy */}
          <div className="animate-hero-in flex flex-col justify-end pb-4 lg:pb-12">
            <p className="font-mono text-[12px] tracking-[0.06em] text-[#d97aa5]">
              {PROFILE.role}
            </p>

            <h1 className="mt-5 text-[clamp(3.25rem,7.2vw,6.25rem)] leading-[0.94] font-extrabold tracking-[-0.045em] text-[#f2f2f4] [text-wrap:balance]">
              Sitij Biswal
            </h1>

            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.65] text-[#b5b7bf] md:text-[19px]">
              Building ideas into intelligent experiences across computer vision, natural language
              processing, and offline-first mobile applications.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-full bg-[#f2f2f4] px-7 py-3 text-sm font-semibold text-[#08090b] transition-colors duration-200 hover:bg-[#c24d83] hover:text-white"
              >
                <span>View selected work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 whitespace-nowrap border-b border-white/25 px-1 text-sm font-medium text-[#d8dae1] transition-colors duration-200 hover:border-[#d97aa5] hover:text-[#f2f2f4]"
              >
                <span>GitHub profile</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Upgraded signature arch portrait (no scanlines, no clipping, no mobile overlap) */}
          <div className="animate-hero-in-delay relative flex items-end justify-center lg:justify-end">
            <div className="relative flex w-full max-w-[420px] items-end justify-center pt-4 lg:pt-2">
              {/* Signature subtle concentric ring */}
              <div
                aria-hidden="true"
                className="animate-ring-subtle pointer-events-none absolute left-1/2 top-[48%] aspect-square w-[112%] max-w-[480px] rounded-full border border-[#c24d83]/25"
              >
                <div className="absolute inset-[10%] rounded-full border border-white/[0.08]" />
              </div>

              {/* Arch frame */}
              <div className="portrait-fade relative aspect-[4/4.6] w-full overflow-hidden rounded-t-[999px] border border-b-0 border-white/15 bg-[#121318]">
                {!imgFailed ? (
                  <>
                    <img
                      src={PROFILE.portraitUrl}
                      alt={PROFILE.portraitAlt}
                      width={420}
                      height={483}
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-[center_18%] grayscale contrast-[1.06] brightness-[0.86]"
                    />
                    {/* Soft dark vignette so the bright original studio backdrop merges cleanly into obsidian */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(ellipse 72% 76% at 50% 45%, transparent 28%, rgba(8,9,11,0.58) 76%, rgba(8,9,11,0.9) 100%)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08090b] via-[#08090b]/60 to-transparent"
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#191a21] to-[#08090b] px-6 text-center">
                    <span className="font-mono text-4xl font-semibold text-[#d97aa5]">SB</span>
                    <span className="mt-2 text-sm text-[#b5b7bf]">{PROFILE.fullName}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-width quiet summary strip below the hero split */}
        <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-white/10 py-6 md:grid-cols-4 md:py-7">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-[12px] text-[#8a8d96]">{fact.label}</dt>
              <dd className="mt-1 text-[14px] font-medium text-[#e7e8ec] md:text-[15px]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
