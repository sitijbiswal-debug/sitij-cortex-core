import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center md:px-10">
        <a
          href="#home"
          className="text-xl font-extrabold tracking-[-0.07em] text-[#f2f2f4] transition-opacity hover:opacity-85"
        >
          SITIJ<span className="text-[#c24d83]">.</span>
        </a>

        <p className="font-mono text-[12px] text-[#8a8d96]">
          © 2026 {PROFILE.fullName}
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#b5b7bf] transition-colors hover:text-[#d97aa5]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
