const services = [
  { n: "01", title: "Branding", description: "Menemukan suara, karakter, dan sistem visual yang membuat brand terasa utuh dan mudah dikenali.", tags: "Strategi · Identitas · Panduan brand" },
  { n: "02", title: "Web Design", description: "Merancang pengalaman digital yang jelas, nyaman digunakan, dan selaras dengan karakter bisnis.", tags: "Riset · UI/UX · Prototipe" },
  { n: "03", title: "Web Development", description: "Membangun website yang responsif, cepat, dan siap menemani bisnis berkembang.", tags: "Next.js · Implementasi · Optimasi" },
];

const projects = [
  { n: "01", title: "Basalt Coffee", category: "Identitas brand · Kopi", variant: "circle", mark: "basalt" },
  { n: "02", title: "Nara Botanika", category: "Branding · Perawatan diri", variant: "arch", mark: "nara" },
  { n: "03", title: "Lini Objects", category: "Web design · Produk rumah", variant: "grid", mark: "lini" },
  { n: "04", title: "Saku Roti", category: "Identitas brand · Kuliner", variant: "stripes", mark: "saku" },
  { n: "05", title: "Rumah Senja", category: "Web design · Hospitality", variant: "window", mark: "senja" },
  { n: "06", title: "Nadi Pay", category: "Branding · Fintech", variant: "orbit", mark: "nadi" },
  { n: "07", title: "Arus Bottle", category: "Identitas brand · Gaya hidup", variant: "wave", mark: "arus" },
  { n: "08", title: "Rupa Atelier", category: "Web design · Arsitektur", variant: "blocks", mark: "rupa" },
  { n: "09", title: "Sela Skin", category: "Branding · Perawatan diri", variant: "soft", mark: "sela" },
  { n: "10", title: "Arah Goods", category: "Web development · Retail", variant: "diagonal", mark: "arah" },
  { n: "11", title: "Gelombang Audio", category: "Identitas brand · Audio", variant: "sound", mark: "gelombang" },
  { n: "12", title: "Bumi Tea", category: "Branding · Minuman", variant: "leaf", mark: "bumi" },
  { n: "13", title: "Temu Space", category: "Web design · Ruang kerja", variant: "columns", mark: "temu" },
  { n: "14", title: "Langkah Lari", category: "Identitas brand · Olahraga", variant: "motion", mark: "langkah" },
  { n: "15", title: "Pagi Table", category: "Branding · Peralatan makan", variant: "rings", mark: "pagi" },
  { n: "16", title: "Baca Buku", category: "Web design · Penerbitan", variant: "pages", mark: "baca" },
  { n: "17", title: "Kirim Baik", category: "Web development · Logistik", variant: "parcel", mark: "kirim" },
  { n: "18", title: "Sudut Kafe", category: "Identitas brand · Kuliner", variant: "counter", mark: "sudut" },
  { n: "19", title: "Modu Home", category: "Branding · Furnitur", variant: "modular", mark: "modu" },
  { n: "20", title: "Titik Paper", category: "Identitas brand · Alat tulis", variant: "dots", mark: "titik" },
];

const process = [
  { n: "01", title: "Diskusi", description: "Kita mulai dengan memahami tujuan, tantangan, dan kebutuhan bisnismu." },
  { n: "02", title: "Desain", description: "Kami menyusun arah kreatif lalu mengubahnya menjadi rancangan yang bisa ditinjau bersama." },
  { n: "03", title: "Development", description: "Rancangan diterjemahkan menjadi website yang responsif dan siap digunakan." },
  { n: "04", title: "Launch", description: "Kami merapikan detail akhir dan membantu menyiapkan website untuk diluncurkan." },
];

export function Hero() {
  return <section id="beranda" className="relative isolate overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:px-12 lg:pt-28">
    <div aria-hidden="true" className="hero-orbit absolute -right-20 top-10 -z-10 h-[420px] w-[420px] rounded-full border border-ink/10 sm:right-4 lg:right-20" />
    <div className="mx-auto max-w-7xl">
      <p className="mb-7 flex items-center gap-2 text-xs font-medium uppercase tracking-[.16em] text-ink/60"><span className="h-2 w-2 rounded-full bg-mist" />Studio digital independen · Indonesia</p>
      <h1 className="max-w-5xl text-[3.2rem] font-medium leading-[.95] tracking-[-.085em] sm:text-[clamp(3.6rem,10vw,9rem)] sm:leading-[.91]">Bikin brand-mu<br />punya <span className="font-serif italic">ruang</span><span className="text-mist">.</span></h1>
      <div className="mt-10 flex max-w-5xl flex-col justify-between gap-8 sm:mt-14 sm:flex-row sm:items-end">
        <p className="max-w-md text-base leading-7 text-ink/65 sm:text-lg">Kami membantu UMKM dan startup membangun identitas brand dan website profesional, dari ide pertama sampai siap meluncur.</p>
        <a href="#kontak" className="group inline-flex w-fit items-center gap-5 rounded-full bg-mist px-6 py-4 text-sm font-semibold text-ink transition hover:bg-ink hover:text-bone">Diskusikan Proyek <span className="text-lg transition group-hover:translate-x-1">↗</span></a>
      </div>
      <div className="mt-16 flex items-center justify-between border-t border-ink/15 pt-5 text-[10px] uppercase tracking-[.15em] text-ink/45 sm:mt-24"><span>Strategi · Identitas · Digital</span><a href="#layanan" className="inline-flex items-center gap-2">Jelajahi studio <span aria-hidden="true">↓</span></a></div>
    </div>
  </section>;
}

export function Services() {
  return <section id="layanan" className="section-pad bg-ink text-bone">
    <div className="mx-auto max-w-7xl"><div className="section-intro"><p className="eyebrow text-mist">01 / LAYANAN</p><h2 className="section-title">Hal yang kami<br /><span className="font-serif italic text-mist">kerjakan.</span></h2><p className="section-copy text-bone/60">Dukungan kreatif yang menyambungkan strategi, tampilan, dan teknologi.</p></div>
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-bone/15 bg-bone/15 md:grid-cols-3">{services.map(item => <article key={item.n} className="group bg-ink p-6 sm:p-8"><div className="flex items-start justify-between"><span className="text-xs text-bone/40">{item.n}</span><span className="grid h-9 w-9 place-items-center rounded-full border border-bone/20 text-mist transition group-hover:rotate-45 group-hover:bg-mist group-hover:text-ink">↗</span></div><h3 className="mt-14 text-2xl tracking-tight">{item.title}</h3><p className="mt-4 min-h-20 text-sm leading-6 text-bone/60">{item.description}</p><p className="mt-8 border-t border-bone/15 pt-4 text-[10px] uppercase leading-5 tracking-[.11em] text-bone/45">{item.tags}</p></article>)}</div>
    </div>
  </section>;
}

export function Projects() {
  return <section id="proyek" className="section-pad"><div className="mx-auto max-w-7xl"><div className="section-intro"><p className="eyebrow">02 / PROYEK KONSEP</p><h2 className="section-title">Eksplorasi<br /><span className="font-serif italic">dalam bentuk.</span></h2><p className="section-copy">20 konsep visual fiktif untuk menunjukkan ragam pendekatan studio.</p></div>
    <div className="project-scroller mt-12" role="region" aria-label="Daftar konsep proyek, geser ke samping untuk melihat lainnya" tabIndex={0}>{projects.map(item => <article key={item.n} className="project-card group"><div className={`project-art project-${item.variant} relative grid aspect-[1.4] place-items-center overflow-hidden rounded-2xl`}><span className="absolute left-3 top-3 rounded-full border border-ink/20 bg-bone/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.13em]">Konsep</span><span className="relative z-[1] font-serif text-4xl tracking-[-.08em] sm:text-5xl">{item.mark}</span></div><div className="flex items-start justify-between gap-3 pt-3"><div><h3 className="text-base font-medium">{item.title}</h3><p className="mt-1 text-xs leading-5 text-ink/65">{item.category}</p></div><span className="pt-1 text-[10px] text-ink/60">{item.n}</span></div></article>)}</div>
    </div></section>;
}

export function About() {
  return <section id="tentang" className="section-pad border-y border-ink/10 bg-[#eeede6]"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]"><p className="eyebrow">03 / TENTANG RUANG</p><div><h2 className="section-title max-w-3xl">Ide bagus tumbuh saat diberi <span className="font-serif italic">ruang.</span></h2><p className="mt-7 max-w-2xl text-base leading-7 text-ink/65">Ruang Studio adalah partner kreatif untuk UMKM dan startup yang ingin tampil lebih percaya diri. Kami percaya solusi yang kuat lahir dari rasa ingin tahu, percakapan terbuka, dan perhatian pada kebutuhan nyata bisnis.</p><div className="mt-10 grid gap-6 border-t border-ink/15 pt-6 sm:grid-cols-2"><p className="text-sm leading-6"><span className="mb-2 block text-xs font-semibold uppercase tracking-wider">Dekat dan kolaboratif</span>Kami mengajakmu ikut berpikir dan memberi masukan di setiap tahap.</p><p className="text-sm leading-6"><span className="mb-2 block text-xs font-semibold uppercase tracking-wider">Jelas dari awal</span>Tujuan, ruang lingkup, dan langkah kerja dibicarakan bersama.</p></div></div></div></section>;
}

export function Process() {
  return <section className="section-pad"><div className="mx-auto max-w-7xl"><div className="section-intro"><p className="eyebrow">04 / PROSES KERJA</p><h2 className="section-title">Dari obrolan<br />ke <span className="font-serif italic">peluncuran.</span></h2></div><ol className="mt-12 grid gap-0 border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">{process.map(item => <li key={item.n} className="border-b border-ink/15 py-6 pr-5 sm:border-r sm:px-5 sm:first:pl-0 lg:min-h-56"><span className="text-xs text-ink/40">{item.n}</span><h3 className="mt-8 text-xl">{item.title}</h3><p className="mt-3 text-sm leading-6 text-ink/60">{item.description}</p></li>)}</ol></div></section>;
}

export function Contact() {
  return <section id="kontak" className="bg-mist px-5 py-16 sm:px-8 sm:py-24 lg:px-12"><div className="mx-auto max-w-7xl"><p className="eyebrow">05 / LANGKAH BERIKUTNYA</p><div className="mt-12 flex flex-col justify-between gap-10 md:flex-row md:items-end"><h2 className="max-w-4xl text-[clamp(3.5rem,9vw,8rem)] font-medium leading-[.9] tracking-[-.085em]">Ada ide yang ingin <span className="font-serif italic">dibangun?</span></h2><a href="mailto:hello@example.com" className="group inline-flex min-h-12 shrink-0 items-center gap-5 rounded-full bg-ink px-6 py-4 text-sm font-medium text-bone transition hover:bg-bone hover:text-ink">Kirim email <span className="text-lg transition group-hover:translate-x-1" aria-hidden="true">↗</span></a></div><p className="mt-8 text-sm">Alamat email contoh: <a className="min-h-11 rounded-sm underline decoration-ink/40 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink" href="mailto:hello@example.com">hello@example.com</a>. Alamat ini hanya contoh dan harus diganti sebelum publish.</p></div></section>;
}

export function Footer() {
  return <footer className="bg-ink px-5 py-7 text-bone sm:px-8 lg:px-12"><div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><a href="#beranda" className="text-lg font-semibold tracking-[-.06em]">ruang<span className="text-mist">.</span><span className="ml-2 text-[10px] font-normal tracking-normal text-bone/50">STUDIO</span></a><nav aria-label="Navigasi footer" className="flex gap-5 text-xs text-bone/65"><a className="hover:text-mist" href="#layanan">Layanan</a><a className="hover:text-mist" href="#proyek">Proyek</a><a className="hover:text-mist" href="#tentang">Tentang</a><a className="hover:text-mist" href="#kontak">Kontak</a></nav><p className="text-[10px] text-bone/40">Ruang Studio · Studio kreatif independen</p></div></footer>;
}
