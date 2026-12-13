export type Project = {
  name: string;
  summary: string;
  detail: string;
  stack: string[];
  repo?: string;
  demo?: string;
  note?: string;
};

export type Section = {
  id: string;
  index: string;
  title: string;
};

export const profile = {
  fullName: "Fiky Putra Agus Risananta",
  shortName: "Fiky Putra",
  headline: "Siswa Rekayasa Perangkat Lunak, SMKN Pasirian",
  lead: "Menulis kode untuk hal-hal yang saya ingin pakai sendiri: API pembayaran, alat pemantau situs, dan antarmuka web yang tidak bertele-tele. Kelas XI RPL, tahun ajaran berikutnya kelas XII.",
  status: "Terbuka untuk proyek freelance dan pekerjaan magang saat praktik kerja lapangan.",
  location: "Pasirian, Lumajang, Jawa Timur",
  email: "fikyagristaa@gmail.com",
  whatsapp: { display: "0858 0280 9249", href: "https://wa.me/6285802809249" },
  instagram: { display: "@kyylats", href: "https://instagram.com/kyylats" },
  github: { display: "FikyAgristaa", href: "https://github.com/FikyAgristaa" },
  githubDev: { display: "FikyAgristaa-Dev", href: "https://github.com/FikyAgristaa-Dev" },
};

export const sections: Section[] = [
  { id: "kerja", index: "01", title: "Proyek" },
  { id: "kemampuan", index: "02", title: "Kemampuan" },
  { id: "latar", index: "03", title: "Latar" },
  { id: "kontak", index: "04", title: "Kontak" },
];

export const projects: Project[] = [
  {
    name: "QRIS API",
    summary:
      "Layanan yang mengubah QRIS statis milik merchant menjadi QRIS dinamis dengan nominal yang ditentukan, lengkap dengan perhitungan CRC16.",
    detail:
      "Dibangun di atas Elysia.js dan Bun, dilengkapi dokumentasi OpenAPI/Swagger serta halaman uji coba. Pengemasan lewat Docker dan nginx untuk pemasangan di server sendiri.",
    stack: ["TypeScript", "Elysia.js", "Bun", "Docker", "nginx"],
    repo: "https://github.com/FikyAgristaa/qris-api",
  },
  {
    name: "Judol Hunter",
    summary:
      "Alat penelusur situs judi online: crawler mengumpulkan halaman, lalu penapis berbasis Python memeriksa gambar dan teks untuk mengukur indikasi.",
    detail:
      "Berisi crawler, ekstraktor nomor rekening bank dan dompet digital yang tercantum di situs, verifikator gambar dengan model visi, penganalisis teks, basis data MySQL, serta dasbor pemantauan berbasis Node.js.",
    stack: ["Node.js", "Python", "MySQL", "PM2"],
    repo: "https://github.com/FikyAgristaa/judol-hunter",
  },
  {
    name: "Kalmetika",
    summary:
      "Situs belajar barisan dan deret untuk siswa, berisi materi aritmetika, geometri, deret tak hingga, dan kalkulator langkah penyelesaian.",
    detail:
      "Ditulis tanpa kerangka kerja: HTML, CSS, dan JavaScript murni, dengan halaman terpisah per topik supaya mudah dibaca di ponsel saat belajar.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/FikyAgristaa/kalmetika",
  },
  {
    name: "KyyProjects",
    summary:
      "Modifikasi pustaka Baileys untuk WhatsApp, dipakai sebagai dasar bot pesan otomatis.",
    detail:
      "Penyesuaian pada lapisan sesi, proses pemasangan perangkat, dan pesan interaktif, lalu dipakai ulang oleh proyek bot lain di akun yang sama.",
    stack: ["JavaScript", "Node.js", "WebSocket"],
    repo: "https://github.com/FikyAgristaa/KyyProjects",
  },
  {
    name: "Kyy Market",
    summary: "Halaman pemasaran untuk layanan hosting dan kebutuhan server.",
    detail:
      "Satu halaman statis berisi paket layanan, keunggulan, dan jalur pemesanan. Dibuat sebagai latihan menyusun tata letak penjualan yang cepat dimuat.",
    stack: ["HTML", "CSS"],
    repo: "https://github.com/FikyAgristaa/produk",
    demo: "https://produk-kyy.vercel.app",
  },
];

export const skillGroups: { area: string; items: string[]; basis: string }[] = [
  {
    area: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    basis: "Halaman statis, situs belajar, dan portofolio ini sendiri.",
  },
  {
    area: "Backend",
    items: ["Node.js", "Bun", "Elysia.js", "PHP", "Laravel", "Python", "Express"],
    basis: "API QRIS, dashboard Judol Hunter, dan tugas sekolah berbasis PHP.",
  },
  {
    area: "Basis data",
    items: ["MySQL", "MariaDB", "PostgreSQL"],
    basis: "Skema dan kueri untuk dashboard serta proyek tugas akhir.",
  },
  {
    area: "Operasional",
    items: ["Linux", "nginx", "Docker", "PM2", "Git", "GitHub", "Cloudflare"],
    basis: "Menjalankan sendiri API dan dasbor di VPS, termasuk TLS dan proses latar.",
  },
];

export const timeline = [
  {
    period: "2024 - sekarang",
    title: "Rekayasa Perangkat Lunak",
    place: "SMKN Pasirian",
    body: "Kelas XI. Materi pemrograman dasar, basis data, pemrograman web, dan pemrograman berorientasi objek. Tahun ajaran berikutnya naik ke kelas XII dan menempuh praktik kerja lapangan.",
  },
  {
    period: "2024 - sekarang",
    title: "Proyek mandiri",
    place: "Di luar jam sekolah",
    body: "Membangun API QRIS, alat penelusur judi online, situs belajar matematika, dan bot WhatsApp yang dipakai sendiri maupun oleh orang lain.",
  },
  {
    period: "2025",
    title: "Uji Kompetensi Keahlian",
    place: "SMKN Pasirian",
    body: "Menyusun aplikasi manajemen sekolah berbasis web sebagai syarat kelulusan kompetensi keahlian.",
  },
];
