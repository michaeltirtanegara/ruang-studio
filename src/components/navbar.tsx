"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Layanan", href: "#layanan" },
  { label: "Proyek", href: "#proyek" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

function NavIcon({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px] shrink-0">
      {index === 0 && <><path d="M5 7h14M5 12h9M5 17h11" /><circle cx="18" cy="17" r="1.5" /></>}
      {index === 1 && <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>}
      {index === 2 && <><circle cx="12" cy="8" r="3" /><path d="M5.5 19c.8-3 3-4.5 6.5-4.5s5.7 1.5 6.5 4.5" /></>}
      {index === 3 && <><rect x="3.5" y="5" width="17" height="14" rx="2" /><path d="m4.5 7 7.5 6 7.5-6" /></>}
    </svg>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function updateNavbar() {
      setIsCompact(window.scrollY > 48);
    }

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  return (
    <header
      className="sticky top-0 z-20 border-b border-ink/10 bg-bone/95 backdrop-blur-md"
      onKeyDown={(event) => {
        if (isOpen && event.key === "Escape") {
          setIsOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-300 ease-out sm:px-8 lg:px-12 ${isCompact ? "h-[56px]" : "h-[72px] sm:h-[76px]"}`}>
        <a href="#beranda" aria-label="Ruang Studio, beranda" className={`rounded-sm font-semibold tracking-[-0.06em] transition-[font-size] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${isCompact ? "text-base" : "text-lg"}`}>
          ruang<span className="text-mist">.</span><span className={isCompact ? "sr-only" : "ml-2 text-[10px] font-normal tracking-normal text-ink/60"}>STUDIO</span>
        </a>

        <nav aria-label="Navigasi utama" className={`hidden items-center text-sm transition-all duration-300 md:flex ${isCompact ? "gap-1 rounded-full border border-ink/10 bg-bone/90 p-1 shadow-sm backdrop-blur" : "gap-5"}`}>
          {links.map((link, index) => <a key={link.href} aria-label={link.label} title={isCompact ? link.label : undefined} className={`nav-link flex items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${isCompact ? "h-10 w-10 border border-transparent hover:border-ink/15 hover:bg-white" : "min-h-11 gap-2 px-3 py-2"}`} href={link.href}>
            {isCompact && <NavIcon index={index} />}
            <span className={isCompact ? "sr-only" : ""}>{link.label}</span>
          </a>)}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-ink/25 text-ink hover:bg-ink hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink md:hidden"
          aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={isOpen}
          aria-controls="navigasi-mobile"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span aria-hidden="true" className="text-xl leading-none">{isOpen ? "×" : "☰"}</span>
        </button>
      </div>

      <nav id="navigasi-mobile" hidden={!isOpen} aria-label="Navigasi mobile" className="border-t border-ink/10 bg-bone px-5 py-3 md:hidden">
        {links.map((link) => <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="flex min-h-12 items-center border-b border-ink/10 text-sm last:border-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink">{link.label}<span aria-hidden="true" className="ml-auto">↗</span></a>)}
      </nav>
    </header>
  );
}
