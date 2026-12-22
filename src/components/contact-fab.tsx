"use client";

import { useRef, useState } from "react";

const email = "hello@example.com";
const whatsappNumber = "6200000000000";
const whatsappMessage = encodeURIComponent("Halo Ruang Studio, saya ingin berdiskusi tentang proyek.");

export function ContactFab() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          setIsOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <div key={isOpen ? "open" : "closed"} id="pilihan-kontak" hidden={!isOpen} className="contact-menu mb-3 w-[min(19rem,calc(100vw-2.5rem))] rounded-2xl border border-black/10 bg-white p-4 text-ink shadow-xl">
          <p className="px-1 pb-2 text-sm font-semibold">Hubungi Ruang Studio</p>
          <a
            href={`mailto:${email}`}
            onClick={() => setIsOpen(false)}
            className="contact-menu-item flex min-h-12 items-center justify-between rounded-xl px-3 text-sm transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink"
          >
            <span>Email <span className="ml-1 text-xs text-ink/60">({email})</span></span><span aria-hidden="true">↗</span>
          </a>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsOpen(false)}
            className="contact-menu-item flex min-h-12 items-center justify-between rounded-xl px-3 text-sm transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink"
          >
            <span>WhatsApp <span className="ml-1 text-xs text-ink/60">(nomor dummy)</span></span><span aria-hidden="true">↗</span>
          </a>
          <p className="contact-menu-item mt-2 px-3 text-[11px] leading-5 text-ink/60">Email dan nomor WhatsApp ini hanya contoh. Ganti sebelum website dipublikasikan.</p>
      </div>
      <button
        ref={triggerRef}
        type="button"
        aria-label={isOpen ? "Tutup pilihan kontak" : "Buka pilihan kontak"}
        aria-expanded={isOpen}
        aria-controls="pilihan-kontak"
        onClick={() => setIsOpen((open) => !open)}
        className="flex min-h-14 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#444444] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          {isOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <><path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.6 8.6 0 0 1-3.5-.8L4 19l.9-3.3A7.2 7.2 0 0 1 4 12c0-4.1 3.6-7.5 8-7.5s8 3.3 8 7Z" /><path d="M8 12h.01M12 12h.01M16 12h.01" /></>}
        </svg>
        Kontak
      </button>
    </div>
  );
}
