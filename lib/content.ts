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
  github: { display: "FikyAgristaa-dev", href: "https://github.com/FikyAgristaa-dev" },
};

export const sections: Section[] = [
  { id: "kerja", index: "01", title: "Proyek" },
  { id: "kemampuan", index: "02", title: "Kemampuan" },
  { id: "kegiatan", index: "03", title: "Kegiatan" },
  { id: "latar", index: "04", title: "Latar" },
  { id: "kontak", index: "05", title: "Kontak" },
];
export const projects: Project[] = [
  {
    name: "Kalmetika",
    summary:
      "Situs belajar barisan dan deret untuk siswa: materi aritmetika, geometri, deret tak hingga, dan kalkulator langkah penyelesaian.",
    detail:
      "Ditulis tanpa kerangka kerja, hanya HTML, CSS, dan JavaScript, dengan halaman terpisah per topik supaya ringan dibuka di ponsel.",
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://kalmetika.netlify.app",
  },
  {
    name: "Kyy Market",
    summary: "Halaman pemasaran untuk layanan hosting dan kebutuhan server.",
    detail:
      "Satu halaman statis berisi paket layanan, keunggulan, dan jalur pemesanan. Latihan menyusun tata letak penjualan yang cepat dimuat.",
    stack: ["HTML", "CSS"],
    demo: "https://produk-kyy.vercel.app",
  },
  {
    name: "TopNesia",
    summary: "Situs top up game dan PPOB dengan panel admin untuk mengelola katalog dan transaksi.",
    detail:
      "Memakai Laravel dan MySQL, dengan katalog produk, keranjang, pembayaran QRIS, dan panel admin untuk memantau pesanan dan stok.",
    stack: ["PHP", "Laravel", "MySQL", "nginx"],
    demo: "https://topnesia.web.id",
  },
  {
    name: "Five Legends",
    summary: "Game edukasi sejarah Indonesia berbasis web, dimainkan di browser tanpa instalasi.",
    detail:
      "Dibangun dalam kelompok menggunakan Phaser 3 (frontend) dan FastAPI (backend), dengan fitur gameplay, kuis sejarah, dan sistem akun pemain.",
    stack: ["Phaser 3", "TypeScript", "FastAPI", "Python", "SQLite"],
    demo: "https://fivelegends.web.id",
  },
  {
    name: "Panel Pterodactyl",
    summary: "Panel pengelolaan server game berbasis Pterodactyl di VPS.",
    detail:
      "Menangani nginx, sertifikat TLS, Wings daemon, dan pemisahan data antar pengguna.",
    stack: ["Pterodactyl", "nginx", "MariaDB", "Linux"],
  },
];

export const skillGroups: { area: string; items: string[]; basis: string }[] = [
  {
    area: "Web",
    items: ["HTML", "CSS", "JavaScript", "PHP"],
    basis: "Dipakai untuk halaman sekolah, situs Kalmetika, dan tugas pemrograman web.",
  },
  {
    area: "Backend dan data",
    items: ["Node.js", "MySQL", "Laravel dasar"],
    basis: "Pernah dipakai di proyek sendiri, masih dalam tahap belajar.",
  },
  {
    area: "Perangkat dan sistem",
    items: ["Git", "Linux dasar", "nginx dasar"],
    basis: "Cukup untuk mengunggah proyek dan menjalankan situs di VPS.",
  },
  {
    area: "Perangkat keras",
    items: ["Arduino", "Sensor ultrasonik", "Robot line follower"],
    basis: "Merakit dan memprogram robot pengikut garis.",
  },
];

export const learningNote =
  "Saya belum mahir di semua bidang di atas. Saya banyak belajar mandiri, dan memakai AI serta AI agent sebagai pembimbing ketika mengerjakan proyek di waktu luang, lalu memeriksa hasilnya sendiri.";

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
    body: "Membangun situs belajar matematika, halaman pemasaran layanan, dan bot WhatsApp; belajar lewat proyek kecil yang dipakai sendiri maupun orang lain.",
  },
  {
    period: "2025",
    title: "Uji Kompetensi Keahlian",
    place: "SMKN Pasirian",
    body: "Menyusun aplikasi manajemen sekolah berbasis web sebagai syarat kelulusan kompetensi keahlian.",
  },
];

export type Activity = {
  title: string;
  kind: string;
  body: string;
  link?: { label: string; href: string };
  images?: { src: string; alt: string }[];
};

export const activities: Activity[] = [
  {
    title: "Relawan pelatihan Papan Interaktif Digital",
    kind: "Relawan",
    body: "Terlibat dalam pembekalan dan praktik penggunaan Papan Interaktif Digital (PID) untuk 46 guru SMP se-Kabupaten Lumajang. Tugasnya membantu guru mencoba perangkat dan menyiapkan materi ajar di papan.",
    images: [
      { src: "/bukti/pid/pid-1.jpg", alt: "Ruang kelas dengan papan interaktif besar dan siswa bekerja di laptop" },
      { src: "/bukti/pid/pid-2.jpg", alt: "Guru-guru duduk dengan laptop menghadap layar digital" },
      { src: "/bukti/pid/pid-3.jpg", alt: "Layar papan interaktif menampilkan langkah pemasangan aplikasi" },
      { src: "/bukti/pid/pid-4.jpg", alt: "Peserta pelatihan dengan laptop di ruang terbuka" },
      { src: "/bukti/pid/pid-5.jpg", alt: "Peserta pelatihan bekerja di meja masing-masing" },
      { src: "/bukti/pid/pid-6.jpg", alt: "Peserta pelatihan menyimak materi di ruangan" },
    ],
  },
];
