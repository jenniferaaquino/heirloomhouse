import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const links = [
    { href: '#process', label: 'Process' },
    { href: '#frames', label: 'Frames' },
    { href: '#preview', label: 'Live Preview' },
    { href: '#workflow', label: 'Workflow' },
    { href: '#pricing', label: 'Pricing' },
  ];

  const scrollTo = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/60 bg-[#FAF9F6]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="flex items-center gap-2.5">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect x="3" y="3" width="26" height="26" rx="1" stroke="#2C3E50" strokeWidth="1.5" />
            <rect x="8" y="8" width="16" height="16" stroke="#9CAF88" strokeWidth="1" />
            <path d="M11 19 L13 14 L16 17 L19 12 L21 19" stroke="#D4AF37" strokeWidth="1.2" fill="none" strokeLinejoin="round" />
          </svg>
          <div className="leading-tight">
            <div className="font-serif text-lg font-semibold tracking-tight text-[#2C3E50]">Heirloom House</div>
            <div className="-mt-0.5 text-[10px] uppercase tracking-[0.22em] text-[#9CAF88]">Co. · Est. 2025</div>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="text-sm font-medium text-[#2C3E50]/80 transition hover:text-[#2C3E50]"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => scrollTo('#preview')}
            className="rounded-full border border-[#2C3E50] px-5 py-2 text-sm font-medium text-[#2C3E50] transition hover:bg-[#2C3E50] hover:text-[#FAF9F6]"
          >
            Try It Free
          </button>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? <X className="h-6 w-6 text-[#2C3E50]" /> : <Menu className="h-6 w-6 text-[#2C3E50]" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-stone-200/60 bg-[#FAF9F6] md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="rounded-md px-3 py-2 text-left text-sm font-medium text-[#2C3E50] hover:bg-stone-100"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('#preview')}
              className="mt-2 rounded-full bg-[#2C3E50] px-5 py-2.5 text-sm font-medium text-[#FAF9F6]"
            >
              Try It Free
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
