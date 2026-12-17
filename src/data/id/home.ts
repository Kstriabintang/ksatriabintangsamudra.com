// Indonesian texts for the home page. Same facts as the English data files; keep both in step.
import type { Playground } from '../playground';

export const heroId = {
  kicker: 'Ksatria Bintang Samudra · Pembuat Website & Aplikasi · Riau',
  headline: { lead: 'Website dan aplikasi', em: 'yang benar-benar jalan', tail: '.' },
  roles: ['Website & toko online', 'Aplikasi & SaaS', 'Otomasi & AI'],
  availability: 'Menerima proyek baru',
  proof: ['15+ produk aktif', '30+ repo publik', 'Pembayaran QRIS'],
};

export const aboutIdHome = {
  headline: { lead: 'Saya membangun,', em: 'lalu menjaganya tetap jalan.' },
  intro:
    'Saya Bintang, pembuat website dan aplikasi dari Riau. Saat ini saya mengerjakan CoalTrack, absensi dan penggajian anti-curang untuk tambang; Vensix, gerbang AI dengan saldo Rupiah; dan Luxavero LLC, perusahaan saya di Amerika yang menaungi produk-produk itu.',
  personality:
    'Sebelum membuat produk, saya menguji keamanannya: penetration testing untuk klien di Upwork, lalu mengelola Google Workspace untuk perusahaan tambang. Kebiasaan itu terbawa. Setiap data masuk saya curigai dulu, setiap angka saya anggap akan dicek pelanggan.',
  closer:
    'Saya mulai dari rencana tertulis, memakai AI supaya cepat, dan memeriksa semuanya sebelum tayang. Kalau Anda punya ide yang ingin jadi website atau aplikasi sungguhan, mari dibicarakan.',
  portraitCaption: 'Riau, Indonesia',
  collageCaption: 'CoalTrack · 2026',
  collageAlt: 'Dashboard operasional CoalTrack dengan data contoh',
  facts: [
    { value: '15+', label: 'Produk aktif' },
    { value: '30+', label: 'Repo publik' },
    { value: '0°', label: 'Garis lintang rumah' },
    { value: 'QRIS', label: 'Pembayaran bawaan' },
    { value: '7', label: 'Bahasa dalam satu aplikasi' },
    { value: 'Agen AI', label: 'Sedang ditekuni' },
  ],
  more: [
    { emoji: '🛒', label: 'Jasa toko online', desc: 'Katalog, keranjang, dan QRIS untuk UMKM, lengkap dengan harga.', href: '/id/jasa-pembuatan-website-toko-online/' },
    { emoji: '📁', label: 'Proyek', desc: 'Contoh hasil kerja yang bisa langsung dibuka.', href: '/id/proyek/' },
    { emoji: '🐙', label: 'GitHub', desc: 'Lebih dari 30 repo publik: alat, demo, dan percobaan.', href: 'https://github.com/Kstriabintang' },
  ],
};

export const currentlyId = [
  { emoji: '🤖', label: 'Membangun', value: 'Gerbang AI Vensix' },
  { emoji: '🚜', label: 'Merilis', value: 'CoalTrack 1.8' },
  { emoji: '🧠', label: 'Mendalami', value: 'Kerja sama banyak agen AI' },
  { emoji: '📍', label: 'Tinggal di', value: 'Riau, Indonesia' },
  { emoji: '🌏', label: 'Melayani', value: 'Seluruh Indonesia dan luar negeri' },
];

/** Keyed by tool title, so posters, links and logins stay in one place (src/data/playground.ts). */
const tools: Record<string, { meta: string; desc: string }> = {
  'DevSec Toolbox': { meta: 'Keamanan · DevSecOps', desc: '68 alat untuk programmer dan keamanan. Sebagian berjalan di perangkat Anda, sebagian memindai celah, website, TLS, dan DNS.' },
  'HAND//TRACE': { meta: 'AR · Kamera', desc: 'Melukis dengan cahaya dan menggerakkan partikel memakai gerakan tangan di depan kamera. Semuanya diproses di perangkat Anda.' },
  ResumeKita: { meta: 'Karier · PDF', desc: 'Pembuat CV yang terbaca sistem perekrutan (ATS). Isi formulir, unduh PDF. Tanpa login, data tidak keluar dari perangkat.' },
  Termle: { meta: 'Harian · Tebak kata', desc: 'Tebak istilah teknologi lima huruf dalam enam kesempatan. Kata baru setiap hari.' },
  'IT Quiz': { meta: 'Bertingkat · Ujian IT', desc: 'Ujian IT singkat tingkat Junior, Mid, dan Senior. Soalnya diacak, dan waktunya makin ketat di tingkat atas.' },
  'Chess vs Claude': { meta: 'Papan 3D · Lawan komputer', desc: 'Catur 3D dengan tingkat Mudah, Sedang, dan Ahli. Sentuh untuk menggerakkan bidak.' },
  'Tech Crossword': { meta: 'TTS · Teka-teki', desc: 'Teka-teki silang berisi 15 istilah teknologi yang saling berkait, dari React sampai Redis.' },
  'Dev Persona': { meta: 'Tes kepribadian · IT', desc: 'Jawab 10 pertanyaan dan ketahui tipe Anda sebagai engineer, lalu bagikan hasilnya.' },
  'Cyber Case': { meta: 'Penyelidikan · Keamanan', desc: 'Jadi analis keamanan: periksa log, temukan tanda pembobolan, dan pecahkan kasusnya.' },
  Luxavero: { meta: 'Perusahaan saya · Wyoming, AS', desc: 'Studio software saya yang terdaftar di Amerika, rumah untuk produk sendiri dan pekerjaan klien.' },
  VenWave: { meta: 'Musik · Next.js', desc: 'Aplikasi streaming musik lengkap dengan katalog dari banyak sumber, pemutar tanpa jeda, dan halaman yang mempelajari selera Anda.' },
};
const bandNames: Record<string, { name: string; allLabel: string }> = {
  Tools: { name: 'Alat', allLabel: 'Semua proyek' },
  Games: { name: 'Permainan', allLabel: 'Semua permainan' },
  Ventures: { name: 'Usaha', allLabel: 'Semua proyek' },
};
const badge: Record<string, 'Aktif' | 'Baru'> = { Live: 'Aktif', New: 'Baru' };
const cta: Record<string, string> = { Play: 'Main', 'See the demo': 'Lihat demo' };

export function playgroundId(en: Playground): Playground {
  return {
    eyebrow: 'Coba langsung',
    title: { lead: 'Alat yang bisa', em: 'dipakai sekarang' },
    sub: 'Alat gratis buatan saya yang berjalan di browser, tanpa daftar dan tanpa iklan. Sebagian tampilannya berbahasa Inggris.',
    bands: en.bands.map((b) => ({
      ...b,
      ...bandNames[b.name],
      items: b.items.map((t) => ({
        ...t,
        ...tools[t.title],
        badge: t.badge && badge[t.badge],
        ctaLabel: t.ctaLabel ? (cta[t.ctaLabel] ?? t.ctaLabel) : 'Buka',
      })),
    })),
  };
}

export const toolkitId: Record<string, string> = {
  'Core focus': 'Fokus utama',
  Foundations: 'Dasar',
  'AI & Automation': 'AI & Otomasi',
  Security: 'Keamanan',
  'Backend & Infrastructure': 'Backend & Infrastruktur',
  'Frontend & Mobile': 'Tampilan & Aplikasi HP',
  'Data & Storage': 'Data & Penyimpanan',
  'Cloud & DevOps': 'Cloud & DevOps',
};

export const travelId = {
  heading: { num: '03', lead: 'Tempat yang pernah', em: 'saya datangi' },
  subtitle: { lead: 'Dari', em: 'khatulistiwa', tail: 'sampai Himalaya, perjalanan saya sejauh ini' },
  ariaLabel: 'Bola dunia interaktif berisi tempat yang pernah saya datangi',
  memory: {
    indonesia: 'Rumah. Saya tinggal di Riau, dan daftar lainnya membentang dari Pontianak dan Batam, lalu Jawa, sampai Bali.',
    india: 'Dari hutan pinus Kasol di Lembah Parvati, Himalaya, sampai ibu kotanya, Delhi.',
    malaysia: 'Sepang di Selangor, tepat di selatan Kuala Lumpur.',
  } as Record<string, string>,
  stats: ['Negara', 'Benua', 'Kota'],
};
