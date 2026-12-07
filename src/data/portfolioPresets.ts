import {
  ExperienceItem,
  PersonaPresetId,
  PortfolioConfig,
  ProjectItem,
  ServiceCapability,
  TestimonialItem,
} from '../utils/portfolioLogic';

export const GENERATED_IMAGES = {
  heroStudio: '/src/assets/images/hero_creative_studio_1796611947356.jpg',
  fintechDashboard:
    '/src/assets/images/project_fintech_dashboard_1796611948971.jpg',
  architectureWeb:
    '/src/assets/images/project_architecture_web_1796611947883.jpg',
  mobileWellness:
    '/src/assets/images/project_mobile_wellness_1796611947654.jpg',
  designSystem:
    '/src/assets/images/project_design_system_1796611948646.jpg',
  audioHardware:
    '/src/assets/images/project_audio_hardware_1796611948203.jpg',
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'karsa-capital',
    title: 'Karsa Capital Analytics',
    client: 'PT Karsa Finansial Nusantara',
    category: 'Produk Web',
    year: 2026,
    featured: true,
    summary:
      'Platform analitik portofolio institusional dengan tata letak kepadatan tinggi, navigasi keyboard penuh, dan pemrosesan grafik real-time.',
    challenge:
      'Analis investasi kesulitan membandingkan alokasi aset lintas sektor karena dashboard lama membutuhkan 6 kali klik dan memuat tabel hingga 4 detik.',
    solution:
      'Merancang ulang arsitektur informasi menjadi tampilan terpadu dengan filter instan, angka tabular berpresisi tinggi, serta sistem palet kontras tinggi.',
    deliverables: [
      'Arsitektur Informasi',
      'Desain Antarmuka',
      'Frontend React & TypeScript',
      'Visualisasi Data',
    ],
    metrics: [
      { label: 'Kecepatan Muat Awal', value: '0.7 detik' },
      { label: 'Efisiensi Tugas Analis', value: '+58% lebih cepat' },
      { label: 'Skor Lighthouse', value: '99 / 100' },
    ],
    imageUrl: GENERATED_IMAGES.fintechDashboard,
    liveUrl: 'https://example.com/karsa-capital',
  },
  {
    id: 'monograf-arsitektur',
    title: 'Monograf Studio Ruang',
    client: 'Biro Arsitektur Matra',
    category: 'Identitas Visual',
    year: 2025,
    featured: false,
    summary:
      'Arsip digital monograf arsitektur dengan grid Swiss ketat, tipografi editorial kontras, dan pengalaman baca bebas distraksi.',
    challenge:
      'Karya arsitektur berkualitas tinggi terlihat datar di situs lama akibat tata letak yang padat dan pemuatan galeri foto yang lambat.',
    solution:
      'Membangun galeri berbasis proporsi gambar adaptif dengan transisi halus dan narasi proyek yang menekankan cahaya serta material bangunan.',
    deliverables: [
      'Arah Kreatif',
      'Sistem Tipografi Editorial',
      'Galeri Lightbox Interaktif',
    ],
    metrics: [
      { label: 'Durasi Baca Rata-rata', value: '4m 20d' },
      { label: 'Permintaan Konsultasi', value: '+140% dalam 6 bulan' },
      { label: 'Retensi Pengunjung', value: '68%' },
    ],
    imageUrl: GENERATED_IMAGES.architectureWeb,
    liveUrl: 'https://example.com/monograf-ruang',
  },
  {
    id: 'hening-mobile',
    title: 'Hening Jurnal Harian',
    client: 'Hening Wellness Lab',
    category: 'Aplikasi Mobile',
    year: 2025,
    featured: false,
    summary:
      'Aplikasi refleksi harian dan manajemen fokus untuk profesional sibuk dengan interaksi gestur halus dan mode baca malam.',
    challenge:
      'Pengguna berhenti menggunakan aplikasi jurnal dalam minggu pertama karena alur pencatatan terasa seperti mengisi formulir panjang.',
    solution:
      'Menyederhanakan alur entri harian menjadi 3 langkah taktil kurang dari 45 detik dengan tipografi tenang dan pengingat kontekstual.',
    deliverables: [
      'Riset Pengguna',
      'Prototipe Interaktif',
      'Desain iOS & Android',
    ],
    metrics: [
      { label: 'Retensi Hari ke-30', value: '47% pengguna aktif' },
      { label: 'Rating App Store', value: '4.9 / 5.0' },
      { label: 'Waktu Selesai Entri', value: '38 detik' },
    ],
    imageUrl: GENERATED_IMAGES.mobileWellness,
    liveUrl: 'https://example.com/hening-app',
  },
  {
    id: 'aksara-design-system',
    title: 'Aksara Design System',
    client: 'Layanan Publik Terpadu',
    category: 'Sistem Desain',
    year: 2026,
    featured: true,
    summary:
      'Sistem desain multi-produk mencakup 48 komponen aksesibel standar WCAG AA, token warna adaptif, dan dokumentasi interaktif.',
    challenge:
      'Empat tim produk berbeda mengembangkan tombol, tabel, dan formulir secara terpisah sehingga pengalaman pengguna tidak konsisten.',
    solution:
      'Menyatukan token desain, spesifikasi aksesibilitas keyboard, dan pustaka komponen React siap pakai dengan dokumentasi langsung.',
    deliverables: [
      'Audit Komponen UI',
      'Token Desain & Tema',
      'Pustaka Komponen React',
      'Dokumentasi WCAG AA',
    ],
    metrics: [
      { label: 'Adopsi Tim Produk', value: '12 tim aktif' },
      { label: 'Kecepatan Rilis Fitur', value: '2.4x lebih cepat' },
      { label: 'Kepatuhan Aksesibilitas', value: '100% WCAG AA' },
    ],
    imageUrl: GENERATED_IMAGES.designSystem,
    liveUrl: 'https://example.com/aksara-system',
  },
  {
    id: 'niskala-audio',
    title: 'Niskala Kontrol Audio',
    client: 'Niskala Acoustic Labs',
    category: 'Produk Web',
    year: 2024,
    featured: false,
    summary:
      'Antarmuka kontrol berbasis web latensi rendah untuk perangkat keras audio studio dengan kalibrasi gain dan meter presisi.',
    challenge:
      'Musisi dan teknisi suara membutuhkan kontrol parameter audio secara nirkabel di studio tanpa menginstal driver berat.',
    solution:
      'Merancang antarmuka WebMIDI/WebAudio dengan kontrol putar presisi, respons visual di bawah 16ms, dan kontras optimal untuk ruang gelap.',
    deliverables: [
      'Desain Kontrol Perangkat',
      'Rekayasa Antarmuka Web',
      'Kalibrasi Meter Real-time',
    ],
    metrics: [
      { label: 'Latensi Visual UI', value: '1.2 ms' },
      { label: 'Kepuasan Teknisi Studio', value: '96%' },
      { label: 'Perangkat Terhubung', value: '18.000+ unit' },
    ],
    imageUrl: GENERATED_IMAGES.audioHardware,
    liveUrl: 'https://example.com/niskala-audio',
  },
];

export const DEFAULT_SERVICES: ServiceCapability[] = [
  {
    id: 'product-strategy',
    index: '01',
    title: 'Strategi & Riset Produk',
    summary:
      'Memetakan alur pengguna, audit kegunaan produk eksisting, dan menyusun arsitektur informasi sebelum satu baris kode ditulis.',
    deliverables: [
      'Audit UX & Alur Pengguna',
      'Arsitektur Informasi',
      'Wireframe & Validasi Konsep',
    ],
    timeline: '2–3 minggu',
    baseCostMillion: 12,
    baseWeeks: 2,
  },
  {
    id: 'interface-design',
    index: '02',
    title: 'Desain Antarmuka & Sistem Desain',
    summary:
      'Merancang identitas visual digital yang tajam, komponen terstandarisasi, dan prototipe interaktif berpresisi tinggi.',
    deliverables: [
      'UI High-Fidelity Desktop & Mobile',
      'Token Tipografi & Warna (Terang/Gelap)',
      'Pustaka Komponen Figma',
    ],
    timeline: '3–5 minggu',
    baseCostMillion: 22,
    baseWeeks: 4,
  },
  {
    id: 'frontend-engineering',
    index: '03',
    title: 'Rekayasa Frontend Interaktif',
    summary:
      'Mengubah desain menjadi aplikasi web cepat berbasis React dan TypeScript dengan gerak halus serta keterbacaan kode jangka panjang.',
    deliverables: [
      'Kode Produksi React + TypeScript',
      'Animasi 60fps & Dukungan Reduced Motion',
      'Integrasi API & Formulir Tervalidasi',
    ],
    timeline: '3–6 minggu',
    baseCostMillion: 28,
    baseWeeks: 4,
  },
  {
    id: 'performance-accessibility',
    index: '04',
    title: 'Optimasi Performa & Aksesibilitas',
    summary:
      'Audit teknis menyeluruh untuk mempercepat waktu muat, memperbaiki kontras WCAG AA, dan meningkatkan konversi halaman utama.',
    deliverables: [
      'Audit Core Web Vitals & Bundle',
      'Perbaikan Navigasi Keyboard & ARIA',
      'Laporan Teknis & Panduan Tim',
    ],
    timeline: '1–2 minggu',
    baseCostMillion: 10,
    baseWeeks: 2,
  },
];

export const DEFAULT_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    tab: 'pengalaman',
    period: '2023 — Sekarang',
    title: 'Principal Product Designer & Frontend Lead',
    organization: 'Studio Karsa Digital',
    location: 'Jakarta',
    description:
      'Memimpin perancangan sistem desain dan implementasi frontend untuk 14 produk SaaS dan finansial di Asia Tenggara.',
  },
  {
    id: 'exp-2',
    tab: 'pengalaman',
    period: '2020 — 2023',
    title: 'Senior UI/UX Engineer',
    organization: 'Nusantara Pay',
    location: 'Jakarta',
    description:
      'Merancang ulang alur checkout dan dashboard merchant yang berhasil menurunkan waktu penyelesaian transaksi sebesar 41%.',
  },
  {
    id: 'exp-3',
    tab: 'pengalaman',
    period: '2018 — 2020',
    title: 'Frontend Developer',
    organization: 'Biro Kreatif Garis',
    location: 'Bandung',
    description:
      'Membangun situs editorial interaktif dan katalog produk untuk studio arsitektur, penerbit independen, dan merek ritel.',
  },
  {
    id: 'edu-1',
    tab: 'pendidikan',
    period: '2014 — 2018',
    title: 'Sarjana Desain Komunikasi Visual & Interaksi',
    organization: 'Institut Teknologi Bandung',
    location: 'Bandung',
    description:
      'Tugas akhir mengenai sistem tipografi adaptif pada perangkat baca digital dengan predikat Cum Laude.',
  },
  {
    id: 'edu-2',
    tab: 'pendidikan',
    period: '2022',
    title: 'Sertifikasi Spesialis Aksesibilitas Web (CPACC)',
    organization: 'IAAP',
    location: 'Daring',
    description:
      'Pendalaman standar aksesibilitas antarmuka web WCAG 2.2 AA untuk aplikasi publik dan finansial.',
  },
  {
    id: 'awd-1',
    tab: 'penghargaan',
    period: '2025',
    title: 'Site of the Day — Kategori Editorial Portfolio',
    organization: 'Awwwards',
    location: 'Internasional',
    description:
      'Penghargaan untuk proyek Monograf Studio Ruang atas keselarasan tipografi, kecepatan muat, dan interaksi galeri.',
  },
  {
    id: 'awd-2',
    tab: 'penghargaan',
    period: '2024',
    title: 'Best Design System Implementation',
    organization: 'Asia Design Craft Summit',
    location: 'Singapura',
    description:
      'Diakui atas penyatuan 48 komponen aksesibel lintas tim produk dengan dokumentasi interaktif.',
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-1',
    quote:
      'Sebelum bekerja dengan Nadia, tim analis kami butuh hampir empat menit untuk menyusun ringkasan portofolio harian. Setelah arsitektur dashboard baru dirilis, alur kerja turun menjadi di bawah satu menit dengan nol keluhan akurasi.',
    author: 'Hendrawan Pratama',
    role: 'VP of Product',
    organization: 'PT Karsa Finansial Nusantara',
    outcome: '+58% efisiensi tugas harian dalam 3 bulan pertama',
  },
  {
    id: 'testi-2',
    quote:
      'Nadia tidak hanya mengirim file desain statis, ia memahami cara browser merender tipografi dan gerak. Situs monograf kami terasa seperti buku cetak yang hidup di layar, dan jumlah klien komersial kami meningkat signifikan.',
    author: 'Arini Larasati',
    role: 'Principal Architect',
    organization: 'Biro Arsitektur Matra',
    outcome: '+140% permintaan konsultasi dalam 6 bulan',
  },
];

export const PERSONA_PRESETS: Record<PersonaPresetId, PortfolioConfig> = {
  designer: {
    personaId: 'designer',
    brandName: 'Nadia Kusuma',
    roleKicker: 'Product Designer & Frontend Engineer',
    location: 'Jakarta, Indonesia',
    heroHeadline:
      'Merancang produk digital yang presisi, tenang, dan berkarakter.',
    heroLead:
      'Saya membantu perusahaan teknologi dan studio independen mengubah alur kerja kompleks menjadi antarmuka web yang intuitif, cepat, dan terukur.',
    primaryCtaLabel: 'Lihat Karya Pilihan',
    aboutHeadline:
      'Menjembatani kepekaan editorial dengan ketelitian rekayasa perangkat lunak.',
    aboutBio:
      'Selama delapan tahun terakhir, saya bekerja di persimpangan desain sistem, tipografi antarmuka, dan rekayasa frontend modern. Setiap proyek dimulai dari pemahaman masalah bisnis yang konkret, dilanjutkan dengan prototipe interaktif sejak hari pertama agar keputusan desain selalu berpijak pada penggunaan nyata.',
    contactEmail: 'halo@nadiakusuma.id',
    availabilityText: 'Tersedia untuk proyek terpilih Q1–Q2',
    theme: 'light',
    accent: 'cobalt',
    heroImageUrl: GENERATED_IMAGES.heroStudio,
    stats: [
      {
        value: '42+',
        label: 'Produk Digital Dirilis',
        context: 'Sejak 2018 lintas fintech & SaaS',
      },
      {
        value: '8 Tahun',
        label: 'Pengalaman Praktik',
        context: 'Desain antarmuka & frontend',
      },
      {
        value: '99.2%',
        label: 'Rata-rata Skor Performa',
        context: 'Audit Lighthouse produksi',
      },
      {
        value: '14',
        label: 'Penghargaan Industri',
        context: 'Editorial & sistem desain',
      },
    ],
    projects: DEFAULT_PROJECTS,
  },
  engineer: {
    personaId: 'engineer',
    brandName: 'Dimas Pradipta',
    roleKicker: 'Senior Frontend Architect & Creative Technologist',
    location: 'Bandung, Indonesia',
    heroHeadline:
      'Membangun antarmuka web berkinerja tinggi dengan ketelitian arsitektural.',
    heroLead:
      'Spesialis arsitektur React, sistem desain berskala perusahaan, dan interaksi 60fps yang mengutamakan aksesibilitas serta keandalan produksi.',
    primaryCtaLabel: 'Jelajahi Studi Teknis',
    aboutHeadline:
      'Kode yang bersih adalah fondasi dari pengalaman pengguna yang terasa instan.',
    aboutBio:
      'Berpengalaman memimpin tim frontend untuk aplikasi analitik data tinggi dan perangkat web real-time. Fokus utama saya adalah menghilangkan hambatan performa, memastikan aksesibilitas WCAG AA, dan menciptakan pustaka komponen yang menyenangkan bagi pengembang lain.',
    contactEmail: 'dimas@pradipta.dev',
    availabilityText: 'Terbuka untuk konsultasi arsitektur & kontrak',
    theme: 'dark',
    accent: 'emerald',
    heroImageUrl: GENERATED_IMAGES.heroStudio,
    stats: [
      {
        value: '0.6d',
        label: 'Median First Contentful Paint',
        context: 'Di seluruh aplikasi produksi',
      },
      {
        value: '48',
        label: 'Komponen UI Teruji',
        context: 'Cakupan pengujian unit 98%',
      },
      {
        value: '1.2M+',
        label: 'Pengguna Aktif Bulanan',
        context: 'Layanan finansial & ritel',
      },
      {
        value: '100%',
        label: 'Standar WCAG AA',
        context: 'Navigasi keyboard & kontras',
      },
    ],
    projects: DEFAULT_PROJECTS,
  },
  director: {
    personaId: 'director',
    brandName: 'Raka Mahendra',
    roleKicker: 'Creative Director & Brand Architect',
    location: 'Bali & Jakarta',
    heroHeadline:
      'Membentuk narasi visual berkelas untuk merek modern dan institusi budaya.',
    heroLead:
      'Mengarahkan identitas visual, situs editorial, dan kampanye digital yang memadukan estetika monograf dengan efektivitas komersial.',
    primaryCtaLabel: 'Buka Arsip Karya',
    aboutHeadline:
      'Setiap merek memiliki suara unik yang layak tampil jernih tanpa kebisingan visual.',
    aboutBio:
      'Memimpin arahan kreatif untuk studio arsitektur, label fesyen kontemporer, dan perusahaan teknologi rintisan. Pendekatan kami menekankan kesederhanaan struktural, tata letak berbasis grid klasik, serta pemilihan fotografi dan tipografi yang tahan uji waktu.',
    contactEmail: 'studio@rakamahendra.com',
    availabilityText: 'Menerima komisi arah kreatif baru',
    theme: 'light',
    accent: 'cinnabar',
    heroImageUrl: GENERATED_IMAGES.heroStudio,
    stats: [
      {
        value: '28',
        label: 'Identitas Merek Diluncurkan',
        context: 'Asia Tenggara & Eropa',
      },
      {
        value: '3.4x',
        label: 'Rata-rata Kenaikan Konversi',
        context: 'Setelah peluncuran ulang situs',
      },
      {
        value: '11',
        label: 'Publikasi Desain Internasional',
        context: 'Monograf & kurasi digital',
      },
      {
        value: '6 Tahun',
        label: 'Kemitraan Studio Klien',
        context: 'Retensi klien jangka panjang',
      },
    ],
    projects: DEFAULT_PROJECTS,
  },
};
