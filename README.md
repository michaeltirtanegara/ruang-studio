# Ruang Studio

Ruang Studio adalah website demo satu halaman untuk agensi digital fiktif. Halaman ini menampilkan layanan branding dan website, 20 proyek konsep, pendekatan kerja, serta kontak. Dibuat menggunakan Next.js App Router, TypeScript, dan Tailwind CSS.

## Menjalankan di laptop

Pastikan Node.js dan npm sudah terpasang. Dari terminal, masuk ke folder project lalu jalankan:

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser. Hentikan server dengan `Ctrl+C`.

## Production build

Untuk memeriksa dan membangun versi production:

```bash
npm run build
```

Untuk menjalankan hasil build secara lokal:

```bash
npm run start
```

## Bagian yang bisa diganti

- **Nama agency, teks, layanan, dan proyek konsep:** `src/components/sections.tsx`.
- **Nama/logo di navbar:** `src/components/navbar.tsx`.
- **Warna dan tampilan:** token warna serta CSS di `src/app/globals.css`.
- **Judul tab, deskripsi SEO, dan bahasa dokumen:** `src/app/layout.tsx`.
- **Alamat kontak:** bagian Kontak di `src/components/sections.tsx` dan tombol mengambang di `src/components/contact-fab.tsx`. Email `hello@example.com` dan nomor WhatsApp `6200000000000` adalah data dummy; ganti keduanya sebelum publish.
- **Favicon:** `src/app/icon.svg`.

## Batasan demo

- Nama dan identitas 20 proyek adalah konsep fiktif, bukan klaim pekerjaan klien nyata. Visual kartu dibuat secara lokal dengan CSS dan wordmark tipografis.
- Tombol email membuka aplikasi email perangkat melalui `mailto:`. Website tidak mengirim atau menyimpan pesan sendiri; tidak ada form, backend, database, atau API.
- Ganti alamat email contoh dan tinjau semua nama serta materi konsep sebelum website dipublikasikan sebagai agency nyata.

## Upload ke GitHub dan import ke Vercel

Langkah berikut dilakukan oleh pemilik project. Jangan unggah folder `node_modules` atau file rahasia.

1. **Buat repository GitHub privat.** Masuk ke GitHub, pilih **New repository**, isi nama repository, pilih **Private**, lalu buat repository kosong.
2. **Tambahkan project lokal.** Cara yang ramah pemula adalah GitHub Desktop: pilih **File → Add Local Repository** bila folder sudah menjadi repository Git. Jika belum, pilih **File → New Repository**, arahkan lokasi ke folder project ini, lalu buat repository.
3. **Simpan perubahan.** Di GitHub Desktop, tinjau daftar file, isi ringkasan commit, lalu pilih **Commit to main**.
4. **Publikasikan secara privat.** Pilih **Publish repository** dan pastikan opsi **Keep this code private** aktif. Periksa lagi visibilitas repository sebelum mengonfirmasi.
5. **Import ke Vercel.** Masuk ke dashboard Vercel, pilih **Add New → Project**, hubungkan GitHub jika diminta, lalu pilih repository privat Ruang Studio.
6. **Periksa pengaturan project.** Framework seharusnya terdeteksi sebagai Next.js. Biarkan root directory `./` dan pengaturan build default, kecuali Vercel menampilkan pesan yang meminta penyesuaian.
7. **Tinjau sebelum deploy.** Pastikan repository yang dipilih benar dan tidak ada rahasia di daftar file. Deployment baru terjadi setelah kamu menekan tombol **Deploy** di dashboard Vercel.

Project ini belum memerlukan environment variable. Jangan menambahkan password, API key, token, atau file `.env` ke repository.
