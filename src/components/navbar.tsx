"use client";

import { useRef, useState } from "react";

const links = [
  { label: "Layanan", href: "#layanan" },
  { label: "Proyek", href: "#proyek" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:h-[76px] sm:px-8 lg:px-12">
        <a href="#beranda" className="rounded-sm text-lg font-semibold tracking-[-0.06em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
          ruang<span className="text-mist">.</span><span className="ml-2 text-[10px] font-normal tracking-normal text-ink/60">STUDIO</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 text-sm md:flex">
          {links.map((link) => <a key={link.href} className="nav-link min-h-11 rounded-sm px-1 py-3" href={link.href}>{link.label}</a>)}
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
