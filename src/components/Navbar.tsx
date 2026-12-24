import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[72px] border-b border-white/10 bg-[#08090b]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single wordmark */}
        <a
          href="#home"
          className="shrink-0 whitespace-nowrap text-2xl font-extrabold tracking-[-0.07em] text-[#f2f2f4] transition-opacity hover:opacity-85"
        >
          SITIJ<span className="text-[#c24d83]">.</span>
        </a>

        {/* Zone 2: 4 concise single-line links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-[13px] font-medium text-[#c5c7d0] transition-colors hover:text-[#f2f2f4] hover:underline hover:underline-offset-8 hover:decoration-[#c24d83]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden shrink-0 md:block">
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#f2f2f4] px-5 py-2 text-[13px] font-semibold text-[#08090b] transition-colors duration-200 hover:bg-[#c24d83] hover:text-white"
          >
            Get in touch
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#f2f2f4] transition-colors hover:border-[#c24d83] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-b border-white/10 bg-[#0b0c10] px-6 py-6 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-2 py-3 text-base font-medium text-[#d5d7df] transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#f2f2f4] px-5 py-3 text-sm font-semibold text-[#08090b] transition-colors hover:bg-[#c24d83] hover:text-white"
          >
            Get in touch
          </a>
        </nav>
      )}
    </header>
  );
}
