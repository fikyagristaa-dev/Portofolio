# Portofolio Fiky Putra Agus Risananta

Situs portofolio pribadi. Next.js App Router, tanpa basis data, seluruh isi berasal dari satu berkas data.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm start        # jalankan hasil build
```

## Mengubah isi

Semua teks, proyek, kemampuan, dan tautan ada di `lib/content.ts`. Tidak perlu menyentuh komponen untuk memperbarui isi.

- `profile` — nama, ringkasan, lokasi, email, WhatsApp, Instagram, GitHub
- `projects` — daftar proyek beserta tumpukan teknologi dan tautan
- `skillGroups` — kemampuan per bidang, dengan keterangan dasar pengalaman
- `timeline` — riwayat pendidikan dan proyek

## Struktur

```
app/
  layout.tsx          metadata, pemuat tema sebelum render
  page.tsx            halaman tunggal
  globals.css         token warna, tata letak, tema terang dan gelap
  components/
    ThemeToggle.tsx   tombol tema, tersimpan di localStorage
lib/
  content.ts          seluruh data teks
```

## Tema

Terang sebagai bawaan, gelap tersedia lewat tombol di kepala halaman. Pilihan pengguna disimpan di `localStorage` dan dipasang sebelum halaman dilukis supaya tidak berkedip.

## Catatan

Bagian foto profil belum ada di situs ini. Berkas `profile.jpg` di repositori versi lama bukan foto pemilik situs, jadi tidak dipindahkan ke sini.
