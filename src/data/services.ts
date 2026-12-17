// The service catalogue, in English and Indonesian. It feeds the service pages, the hub, the price list, the menus and
// the hreflang pairs. Prices are the owner's starting prices for clients in Indonesia: one number per plan, shared by
// both languages. Only claim experience that a case study on this site can show.

export interface Plan {
  name: string;
  fit: string;
  items: string[];
}
export interface ServiceCopy {
  label: string;
  h1: string;
  title: string;
  description: string;
  lede: string;
  who: string[];
  problems?: string[];
  get: string[];
  extra?: { h: string; p?: string[]; list?: string[] }[];
  plans: Plan[];
  faq: { q: string; a: string }[];
}
export interface Service {
  slug: { en: string; id: string };
  group: 'website' | 'app' | 'automation' | 'care';
  /** Starting price per plan in rupiah; null = by quote. Same order as `plans`. */
  prices: (number | null)[];
  /** Index of the plans that are paid per month. */
  monthly?: number[];
  /** Adds the standard website inclusions (hosting, https, SEO basics …). */
  website?: boolean;
  tech: string[];
  related: string[];
  en: ServiceCopy;
  id: ServiceCopy;
}

export const services: Service[] = [
  {
    slug: { en: 'ecommerce-development', id: 'jasa-pembuatan-website-toko-online' },
    group: 'website',
    prices: [1_500_000, 3_500_000, null],
    website: true,
    tech: ['Next.js', 'React', 'TypeScript', 'Cloudflare Workers', 'QRIS / VaroPay', 'Midtrans / Stripe', 'Supabase / D1'],
    related: ['makmur-motor', 'luxafoir', 'varo-store'],
    en: {
      label: 'Online store',
      h1: 'Online store & payment development',
      title: 'Online Store & Payment Development',
      description: 'Online stores with a catalogue, cart and automatic QRIS payments, built for small businesses. Catalogue sites from IDR 1.5 million.',
      lede: 'A store with its own address that takes QRIS payments and that you can run from your phone.',
      who: ['Sellers who still take every order by chat.', 'Brands moving from a marketplace to a store of their own.', 'Shops that lose time checking transfer receipts one by one.'],
      get: ['A product catalogue with photos, prices and search', 'A cart and checkout made for phones', 'QRIS payments that mark the order as paid on their own', 'An admin page for products, stock and orders', 'Orders recorded once, even when a buyer reloads the page'],
      extra: [
        {
          h: 'How QRIS payments work',
          p: ['The full store includes QRIS through VaroPay, the payment confirmation system I built. The buyer scans a QR with the exact amount already filled in, the money goes straight to your own QRIS account, and the order is marked as paid. The total includes a unique code of a few hundred rupiah, so every payment can be recognised.', 'VaroPay is not a payment gateway and never holds your money. It needs two things from you:'],
          list: ['A QRIS code of your own shop from DANA or ShopeePay', 'One Android phone (version 9 or newer) that stays on, charging and online'],
        },
        {
          h: 'Prefer a payment gateway?',
          p: ['Midtrans and other licensed providers also work, at a different price that I put in the quote. Choose one if you need more ways to pay than QRIS, or do not want to keep a phone running. The provider charges its own fee per transaction, and the account is in your name.'],
        },
      ],
      plans: [
        { name: 'Catalogue website', fit: 'For a business that is just starting and still takes orders by chat.', items: ['Up to 20 products with photos and prices', 'Order button that opens your WhatsApp', 'About, location and contact pages', '2 rounds of design changes', 'Ready in 5 to 7 working days'] },
        { name: 'Full online store', fit: 'For a business that wants buyers to order and pay on their own, at any hour.', items: ['Cart and checkout', 'Automatic QRIS payments through VaroPay', 'Admin page for products, stock and orders', '3 rounds of design changes', 'Ready in 10 to 14 working days'] },
        { name: 'Custom store', fit: 'Payment gateway, shipping rates, several branches or a point of sale.', items: ['We first agree on what you really need', 'Price and scope in writing before work starts'] },
      ],
      faq: [
        { q: 'What happens if the phone for VaroPay is off?', a: 'The money still reaches your QRIS account, but the automatic confirmation can be late or need a manual check. Two phones can watch the same QRIS, so one can act as a backup.' },
        { q: 'Can I manage the products myself?', a: 'Yes, the full store has an admin page for products, stock and orders. For the catalogue website, you send me the changes or add an admin page for an extra fee.' },
        { q: 'Can you move my products from a marketplace?', a: 'Yes, as long as you have the photos, names and prices. I count the work by the number of products and put it in the quote.' },
      ],
    },
    id: {
      label: 'Toko online',
      h1: 'Jasa pembuatan website toko online untuk UMKM',
      title: 'Jasa Pembuatan Website Toko Online',
      description: 'Jasa pembuatan website toko online untuk UMKM di Riau dan seluruh Indonesia. Ada katalog, keranjang, dan QRIS otomatis. Mulai Rp1,5 juta.',
      lede: 'Toko Anda punya alamat sendiri di internet, bisa menerima QRIS, dan mudah diatur dari HP.',
      who: ['Penjual yang masih melayani semua pesanan lewat chat.', 'Merek yang ingin punya toko sendiri di luar marketplace.', 'Toko yang lelah mengecek bukti transfer satu per satu.'],
      get: ['Katalog produk lengkap dengan foto, harga, dan pencarian', 'Keranjang dan halaman pembayaran yang nyaman di HP', 'Pembayaran QRIS yang menandai pesanan lunas sendiri', 'Halaman admin untuk produk, stok, dan pesanan', 'Pesanan tercatat satu kali, walaupun pembeli memuat ulang halaman'],
      extra: [
        {
          h: 'Bagaimana pembayaran QRIS bekerja?',
          p: ['Paket toko lengkap sudah termasuk QRIS lewat VaroPay, sistem konfirmasi pembayaran buatan saya. Pembeli scan QR yang nominalnya sudah terisi, uangnya langsung masuk ke QRIS toko Anda, dan pesanan otomatis lunas. Totalnya ditambah kode unik beberapa ratus rupiah, supaya setiap pembayaran bisa dikenali.', 'VaroPay bukan payment gateway dan tidak memegang uang Anda. Yang perlu Anda siapkan:'],
          list: ['QRIS toko Anda sendiri dari DANA atau ShopeePay', 'Satu HP Android versi 9 ke atas yang selalu menyala, dicas, dan tersambung internet'],
        },
        {
          h: 'Mau pakai payment gateway?',
          p: ['Bisa juga memakai Midtrans atau penyedia berizin lainnya. Harganya berbeda dan saya tulis di penawaran. Pilihan ini cocok kalau Anda butuh cara bayar selain QRIS, atau tidak ingin menyiapkan HP khusus. Penyedianya mengenakan biaya per transaksi, dan akunnya atas nama Anda.'],
        },
      ],
      plans: [
        { name: 'Website Katalog', fit: 'Untuk usaha yang baru mulai dan masih melayani pesanan lewat chat.', items: ['Sampai 20 produk lengkap dengan foto dan harga', 'Tombol pesan langsung ke WhatsApp Anda', 'Halaman tentang usaha, lokasi, dan kontak', 'Revisi tampilan 2 kali', 'Selesai 5 sampai 7 hari kerja'] },
        { name: 'Toko Online Lengkap', fit: 'Untuk usaha yang ingin pembeli bisa pesan dan bayar sendiri, kapan saja.', items: ['Keranjang belanja dan halaman pembayaran', 'QRIS otomatis lewat VaroPay', 'Halaman admin untuk produk, stok, dan pesanan', 'Revisi tampilan 3 kali', 'Selesai 10 sampai 14 hari kerja'] },
        { name: 'Toko Khusus', fit: 'Payment gateway, ongkos kirim otomatis, banyak cabang, atau kasir toko.', items: ['Dibahas dulu apa yang benar-benar perlu', 'Harga dan batas pekerjaan ditulis sebelum mulai'] },
      ],
      faq: [
        { q: 'Bagaimana kalau HP untuk VaroPay mati?', a: 'Uangnya tetap masuk ke QRIS Anda, tetapi konfirmasi otomatisnya bisa terlambat atau perlu dicek manual. Satu QRIS bisa dipantau dua HP, jadi yang satu menjadi cadangan.' },
        { q: 'Apakah saya bisa mengatur produk sendiri?', a: 'Bisa. Paket toko lengkap punya halaman admin untuk produk, stok, dan pesanan. Untuk website katalog, perubahannya dikirim ke saya, atau halaman admin ditambahkan dengan biaya tambahan.' },
        { q: 'Bisa memindahkan produk dari marketplace?', a: 'Bisa, asalkan Anda punya foto, nama, dan harganya. Pekerjaannya dihitung dari jumlah produk dan ditulis di penawaran.' },
      ],
    },
  },
  {
    slug: { en: 'company-profile-website', id: 'jasa-pembuatan-website-company-profile' },
    group: 'website',
    prices: [2_000_000, 4_000_000],
    website: true,
    tech: ['Astro', 'Next.js', 'Tailwind CSS', 'Cloudflare Pages / Workers'],
    related: ['makmur-motor', 'daily-kost', 'lavelle'],
    en: {
      label: 'Company profile',
      h1: 'Company profile website',
      title: 'Company Profile Website',
      description: 'Company profile websites that explain what you do, show your work and make you easy to contact. Fast, in one or two languages. From IDR 2 million.',
      lede: 'When a client or a tender committee looks you up, your website should answer their questions before they ask.',
      who: ['Contractors, suppliers and service companies that need to look credible to new clients.', 'Companies that only have a social media page and no website.', 'Offices whose old website is slow, outdated or hard to read on a phone.'],
      get: ['Pages for your profile, services, projects and contact', 'A layout that follows your logo and colours', 'A contact form that goes to your own email', 'A map and WhatsApp button', 'Text that I help tidy up so it reads clearly'],
      extra: [{ h: 'What a good company profile contains', p: ['Visitors usually look for four things: what you do, who you have worked for, whether the office is real, and how to reach you. I build the pages around those questions, so nobody has to dig for them.'] }],
      plans: [
        { name: 'Basic profile', fit: 'For a small company that needs a proper address on the internet.', items: ['Up to 5 pages', 'Contact form and WhatsApp button', '2 rounds of design changes', 'Ready in 5 to 7 working days'] },
        { name: 'Full profile', fit: 'For a company that updates news and projects often.', items: ['Up to 12 pages, with news or project pages', 'Admin page so your staff can add content', 'Two languages, Indonesian and English', '3 rounds of design changes', 'Ready in 10 to 15 working days'] },
      ],
      faq: [
        { q: 'We have no text or photos yet. Is that a problem?', a: 'No. I send you a short list of questions, then turn your answers into page text. Photos from your own phone are fine as long as they are clear. I do not use photos of other people’s projects as if they were yours.' },
        { q: 'Can we get an email with our company name?', a: 'Yes. Once the domain is active I can set up addresses such as info@yourcompany.com. Forwarding to an existing inbox is included, a full mailbox follows the price of the email provider.' },
      ],
    },
    id: {
      label: 'Company profile',
      h1: 'Jasa pembuatan website company profile',
      title: 'Jasa Pembuatan Website Company Profile',
      description: 'Jasa pembuatan website company profile yang menjelaskan usaha Anda, menampilkan hasil kerja, dan mudah dihubungi. Mulai Rp2 juta.',
      lede: 'Saat calon klien atau panitia tender mencari nama perusahaan Anda, websitenya sudah menjawab pertanyaan mereka.',
      who: ['Kontraktor, pemasok, dan perusahaan jasa yang perlu terlihat meyakinkan di mata klien baru.', 'Perusahaan yang baru punya media sosial dan belum punya website.', 'Kantor yang websitenya sudah lama, lambat, atau sulit dibaca di HP.'],
      get: ['Halaman profil, layanan, proyek, dan kontak', 'Tampilan yang mengikuti logo dan warna perusahaan', 'Formulir kontak yang masuk ke email Anda sendiri', 'Peta lokasi dan tombol WhatsApp', 'Bantuan merapikan teks supaya enak dibaca'],
      extra: [{ h: 'Isi company profile yang baik', p: ['Pengunjung biasanya mencari empat hal: perusahaan ini mengerjakan apa, pernah bekerja untuk siapa, kantornya benar ada atau tidak, dan cara menghubunginya. Halamannya saya susun mengikuti pertanyaan itu, jadi tidak ada yang perlu dicari-cari.'] }],
      plans: [
        { name: 'Profil Dasar', fit: 'Untuk perusahaan kecil yang butuh alamat resmi di internet.', items: ['Sampai 5 halaman', 'Formulir kontak dan tombol WhatsApp', 'Revisi tampilan 2 kali', 'Selesai 5 sampai 7 hari kerja'] },
        { name: 'Profil Lengkap', fit: 'Untuk perusahaan yang sering memperbarui berita dan proyek.', items: ['Sampai 12 halaman, termasuk berita atau proyek', 'Halaman admin supaya staf bisa menambah isi', 'Dua bahasa, Indonesia dan Inggris', 'Revisi tampilan 3 kali', 'Selesai 10 sampai 15 hari kerja'] },
      ],
      faq: [
        { q: 'Kami belum punya teks dan foto. Apakah bisa?', a: 'Bisa. Saya kirim daftar pertanyaan singkat, lalu jawabannya saya susun menjadi isi halaman. Foto dari HP sendiri sudah cukup asalkan jelas. Saya tidak memakai foto proyek orang lain seolah-olah milik Anda.' },
        { q: 'Apakah bisa punya email dengan nama perusahaan?', a: 'Bisa. Setelah domainnya aktif, saya bisa menyiapkan alamat seperti info@perusahaananda.com. Penerusan ke email yang sudah ada termasuk dalam paket, sedangkan kotak surat penuh mengikuti harga penyedia emailnya.' },
      ],
    },
  },
  {
    slug: { en: 'portfolio-website', id: 'jasa-pembuatan-website-portfolio' },
    group: 'website',
    prices: [1_000_000, 2_000_000],
    website: true,
    tech: ['Astro', 'React', 'Tailwind CSS', 'Cloudflare Pages / Workers'],
    related: ['loupe', 'statsbuzz', 'ai-job-copilot'],
    en: {
      label: 'Portfolio website',
      h1: 'Personal portfolio website',
      title: 'Personal Portfolio Website',
      description: 'Personal portfolio websites for job seekers, freelancers, photographers and creators. Show real work on one link. From IDR 1 million.',
      lede: 'One link with your best work, your story and your contact, ready to send to a recruiter or a client.',
      who: ['Job seekers who want to show more than a PDF résumé.', 'Freelancers, photographers, designers and developers.', 'Students and lecturers with projects or publications to share.'],
      get: ['A short introduction and photo', 'Your work, each with a picture and a short explanation', 'A résumé page with a PDF download', 'Links to LinkedIn, GitHub, Instagram or Behance', 'A contact button that reaches you directly'],
      extra: [{ h: 'This website is an example', p: ['You are reading a portfolio I built for myself: projects with case studies, a résumé with a PDF, articles, two languages and light and dark themes. Yours can be much simpler. Three pieces of work that are explained well are worth more than twenty without a story.'] }],
      plans: [
        { name: 'One page', fit: 'For a first portfolio or a job application.', items: ['Introduction, up to 6 works and contact on one page', 'Free address, or your own domain for an extra fee', '2 rounds of design changes', 'Ready in 3 to 5 working days'] },
        { name: 'Full portfolio', fit: 'For freelancers who look for clients through their website.', items: ['A separate page for every work', 'Résumé page and article pages', '.com domain for the first year', '3 rounds of design changes', 'Ready in 7 to 10 working days'] },
      ],
      faq: [
        { q: 'I do not have much work yet. Can I still make one?', a: 'Yes. Campus projects, exercises and volunteer work are fine, as long as the page says honestly what they are.' },
        { q: 'Can I update it myself later?', a: 'Yes. Tell me from the start how often you want to add work, so I can prepare the simplest way for you to do it.' },
      ],
    },
    id: {
      label: 'Portfolio pribadi',
      h1: 'Jasa pembuatan website portfolio pribadi',
      title: 'Jasa Pembuatan Website Portfolio Pribadi',
      description: 'Jasa pembuatan website portfolio pribadi untuk pelamar kerja, freelancer, fotografer, dan kreator. Satu tautan berisi karya terbaik. Mulai Rp1 juta.',
      lede: 'Satu tautan berisi karya terbaik, cerita singkat, dan kontak Anda, siap dikirim ke perekrut atau calon klien.',
      who: ['Pelamar kerja yang ingin menunjukkan lebih dari sekadar CV PDF.', 'Freelancer, fotografer, desainer, dan programmer.', 'Mahasiswa dan dosen yang punya proyek atau publikasi.'],
      get: ['Perkenalan singkat dan foto', 'Daftar karya, masing-masing dengan gambar dan penjelasan singkat', 'Halaman CV dengan unduhan PDF', 'Tautan ke LinkedIn, GitHub, Instagram, atau Behance', 'Tombol kontak yang langsung sampai ke Anda'],
      extra: [{ h: 'Website ini salah satu contohnya', p: ['Yang sedang Anda baca adalah portfolio buatan saya sendiri: proyek dengan studi kasus, CV dengan PDF, artikel, dua bahasa, serta tampilan terang dan gelap. Punya Anda boleh jauh lebih sederhana. Tiga karya yang dijelaskan dengan baik lebih berharga daripada dua puluh tanpa cerita.'] }],
      plans: [
        { name: 'Satu Halaman', fit: 'Untuk portfolio pertama atau melamar kerja.', items: ['Perkenalan, sampai 6 karya, dan kontak dalam satu halaman', 'Alamat gratis, atau domain sendiri dengan biaya tambahan', 'Revisi tampilan 2 kali', 'Selesai 3 sampai 5 hari kerja'] },
        { name: 'Portfolio Lengkap', fit: 'Untuk freelancer yang mencari klien lewat website.', items: ['Halaman terpisah untuk setiap karya', 'Halaman CV dan artikel', 'Domain .com untuk tahun pertama', 'Revisi tampilan 3 kali', 'Selesai 7 sampai 10 hari kerja'] },
      ],
      faq: [
        { q: 'Karya saya masih sedikit. Apakah tetap bisa?', a: 'Bisa. Proyek kuliah, latihan, dan kegiatan sukarela boleh ditampilkan, asalkan ditulis jujur apa adanya.' },
        { q: 'Apakah nanti bisa saya perbarui sendiri?', a: 'Bisa. Beri tahu sejak awal seberapa sering Anda ingin menambah karya, supaya saya siapkan cara yang paling mudah untuk Anda.' },
      ],
    },
  },
  {
    slug: { en: 'landing-page', id: 'jasa-pembuatan-landing-page' },
    group: 'website',
    prices: [1_000_000, 2_000_000],
    website: true,
    tech: ['Astro', 'Tailwind CSS', 'Cloudflare Pages / Workers', 'Google Analytics / Meta Pixel'],
    related: ['lavelle', 'coaltrack', 'luxafoir'],
    en: {
      label: 'Landing page',
      h1: 'Landing page for ads and promotions',
      title: 'Landing Page for Ads & Promotions',
      description: 'A fast landing page for one product, event or promotion, with one clear button and visitor tracking for your ads. From IDR 1 million.',
      lede: 'One page, one offer, one button. Made for visitors who arrive from an ad and decide within seconds.',
      who: ['Businesses that run ads on Instagram, Facebook, TikTok or Google.', 'Organisers of events, courses and seminars.', 'Products that are about to launch and need a list of interested people.'],
      get: ['A clear headline, benefits, proof and price', 'One main button: WhatsApp, registration form or purchase', 'A page that opens fast on a phone connection', 'Visitor and click tracking, so you know which ad works', 'A short consultation about the text before I build it'],
      extra: [{ h: 'Landing page or full website?', p: ['Choose a landing page when you have one offer and a deadline. Choose a company profile or store when people need to look around and come back. A landing page can also be added to a website you already have.'] }],
      plans: [
        { name: 'Standard', fit: 'For one product or one event.', items: ['One long page with one main button', 'Free address, or your own domain for an extra fee', '2 rounds of changes', 'Ready in 3 to 5 working days'] },
        { name: 'With form and tracking', fit: 'For campaigns with an advertising budget.', items: ['Registration form with entries in Google Sheets', 'Google Analytics and Meta Pixel installed', 'Two headline versions to compare', '.com domain for the first year', 'Ready in 5 to 7 working days'] },
      ],
      faq: [
        { q: 'Does the price include the ads?', a: 'No. The advertising budget and its management are separate. I make sure the page is ready to receive visitors and that the results can be measured.' },
        { q: 'Can you promise a number of sales?', a: 'No, because that also depends on the product, the price and the ads. What I can do is make a page that is fast, clear and measurable.' },
      ],
    },
    id: {
      label: 'Landing page',
      h1: 'Jasa pembuatan landing page untuk iklan dan promo',
      title: 'Jasa Pembuatan Landing Page',
      description: 'Jasa pembuatan landing page yang cepat untuk satu produk, acara, atau promo. Satu tombol yang jelas, hasil iklan bisa diukur. Mulai Rp1 juta.',
      lede: 'Satu halaman, satu penawaran, satu tombol. Dibuat untuk pengunjung dari iklan yang memutuskan dalam hitungan detik.',
      who: ['Usaha yang beriklan di Instagram, Facebook, TikTok, atau Google.', 'Penyelenggara acara, kursus, dan seminar.', 'Produk yang akan diluncurkan dan perlu daftar peminat.'],
      get: ['Judul yang jelas, manfaat, bukti, dan harga', 'Satu tombol utama: WhatsApp, formulir pendaftaran, atau beli', 'Halaman yang cepat dibuka dengan sinyal HP', 'Catatan pengunjung dan klik, jadi ketahuan iklan mana yang berhasil', 'Konsultasi singkat soal kalimatnya sebelum dibuat'],
      extra: [{ h: 'Landing page atau website lengkap?', p: ['Pilih landing page kalau Anda punya satu penawaran dan batas waktu. Pilih company profile atau toko online kalau orang perlu melihat-lihat dan kembali lagi. Landing page juga bisa ditambahkan ke website yang sudah ada.'] }],
      plans: [
        { name: 'Standar', fit: 'Untuk satu produk atau satu acara.', items: ['Satu halaman panjang dengan satu tombol utama', 'Alamat gratis, atau domain sendiri dengan biaya tambahan', 'Revisi 2 kali', 'Selesai 3 sampai 5 hari kerja'] },
        { name: 'Dengan Formulir dan Pelacakan', fit: 'Untuk promosi yang memakai anggaran iklan.', items: ['Formulir pendaftaran yang masuk ke Google Sheets', 'Google Analytics dan Meta Pixel terpasang', 'Dua versi judul untuk dibandingkan', 'Domain .com untuk tahun pertama', 'Selesai 5 sampai 7 hari kerja'] },
      ],
      faq: [
        { q: 'Apakah sudah termasuk iklannya?', a: 'Belum. Anggaran dan pengelolaan iklan terpisah. Saya memastikan halamannya siap menerima pengunjung dan hasilnya bisa diukur.' },
        { q: 'Apakah penjualannya dijamin naik?', a: 'Tidak bisa dijamin, karena itu juga tergantung produk, harga, dan iklannya. Yang bisa saya kerjakan adalah halaman yang cepat, jelas, dan terukur.' },
      ],
    },
  },
  {
    slug: { en: 'web-development', id: 'jasa-pembuatan-aplikasi-web-internal' },
    group: 'app',
    prices: [8_000_000, 20_000_000],
    tech: ['Next.js', 'React', 'Vue 3', 'TypeScript', 'Laravel', 'Supabase / PostgreSQL', 'Cloudflare Workers', 'Astro'],
    related: ['cendekia-siakad', 'makmur-motor', 'varo-store'],
    en: {
      label: 'Web apps & internal tools',
      h1: 'Custom web application & internal tools development',
      title: 'Custom Web App & Internal Tools Development',
      description: 'Custom web applications for businesses that have outgrown spreadsheets: dashboards, staff portals, approvals and reports. From IDR 8 million.',
      lede: 'For businesses that have outgrown spreadsheets and templates and need software that fits how they actually work.',
      who: ['Operators running the business on spreadsheets, WhatsApp and manual steps.', 'Founders who need a real admin panel, dashboard or customer portal.', 'Teams with an existing app that needs new features or a rebuild on solid foundations.'],
      problems: ['Data lives in scattered spreadsheets with no single source of truth.', 'Work that should be automated is still done by hand every day.', 'An off-the-shelf tool almost fits, but the last 20% is where the business actually lives.'],
      get: ['Dashboards and internal tools with real roles, permissions and a change history', 'Customer and staff portals with secure sign-in', 'Admin panels so non-technical staff own their own content', 'Connections between the tools you already use', 'Exports to Excel and PDF for reports'],
      extra: [{ h: 'Examples of internal projects', list: ['Attendance, shifts and payroll', 'Stock, purchasing and goods in and out', 'Cashier and sales reports per branch', 'Customer billing and payment reminders', 'Letters, approvals and document archives'] }],
      plans: [
        { name: 'One workflow', fit: 'For one job that takes too much time, such as stock or approvals.', items: ['One main process with up to 3 user roles', 'Dashboard and Excel export', 'Training for your staff by video call', 'Ready in about 3 to 5 weeks'] },
        { name: 'Several modules', fit: 'For a system used by several departments.', items: ['Connected modules, for example stock, sales and finance', 'Roles per department and a change history', 'Data moved from your old files', 'Built and tested in stages'] },
      ],
      faq: [
        { q: 'Who owns the source code and the data?', a: 'You do. After the final payment, the source code and the data are yours, including the accounts where the application runs.' },
        { q: 'Can it start small and grow later?', a: 'Yes, and that is what I recommend. We start with the process that costs you the most time, use it, then decide on the next part.' },
      ],
    },
    id: {
      label: 'Aplikasi web & internal',
      h1: 'Jasa pembuatan aplikasi web dan sistem internal perusahaan',
      title: 'Jasa Pembuatan Aplikasi Web dan Sistem Internal',
      description: 'Jasa pembuatan aplikasi web dan sistem internal: absensi, stok, kasir, persetujuan, dan laporan. Pengganti Excel yang tercecer. Mulai Rp8 juta.',
      lede: 'Untuk usaha yang sudah tidak cukup lagi dengan Excel dan grup WhatsApp, dan butuh sistem yang mengikuti cara kerjanya.',
      who: ['Usaha yang masih berjalan dengan Excel, WhatsApp, dan catatan manual.', 'Pemilik yang butuh panel admin, dashboard, atau portal pelanggan sungguhan.', 'Tim yang aplikasinya sudah ada, tetapi perlu fitur baru atau dibangun ulang dengan rapi.'],
      problems: ['Data tersebar di banyak file dan tidak ada yang tahu mana yang terbaru.', 'Pekerjaan yang bisa otomatis masih dikerjakan tangan setiap hari.', 'Aplikasi jadi hampir cocok, tetapi bagian yang kurang justru yang paling penting.'],
      get: ['Dashboard dan sistem internal dengan hak akses yang jelas dan riwayat perubahan', 'Portal pelanggan dan karyawan dengan login yang aman', 'Panel admin yang bisa dipakai staf tanpa latar belakang IT', 'Sambungan antaraplikasi yang sudah Anda pakai', 'Laporan yang bisa diunduh ke Excel dan PDF'],
      extra: [{ h: 'Contoh proyek internal', list: ['Absensi, jadwal kerja, dan penggajian', 'Stok, pembelian, dan barang keluar masuk', 'Kasir dan laporan penjualan per cabang', 'Tagihan pelanggan dan pengingat pembayaran', 'Surat, persetujuan, dan arsip dokumen'] }],
      plans: [
        { name: 'Satu Alur Kerja', fit: 'Untuk satu pekerjaan yang paling menyita waktu, misalnya stok atau persetujuan.', items: ['Satu proses utama dengan sampai 3 jenis pengguna', 'Dashboard dan unduhan Excel', 'Pelatihan staf lewat panggilan video', 'Selesai sekitar 3 sampai 5 minggu'] },
        { name: 'Beberapa Modul', fit: 'Untuk sistem yang dipakai beberapa bagian.', items: ['Modul yang saling terhubung, misalnya stok, penjualan, dan keuangan', 'Hak akses per bagian dan riwayat perubahan', 'Data lama dipindahkan dari file Anda', 'Dibangun dan diuji bertahap'] },
      ],
      faq: [
        { q: 'Kode program dan datanya milik siapa?', a: 'Milik Anda. Setelah pelunasan, kode program dan datanya menjadi milik Anda, termasuk akun tempat aplikasinya berjalan.' },
        { q: 'Apakah bisa mulai dari kecil dulu?', a: 'Bisa, dan itu yang saya sarankan. Mulai dari proses yang paling menyita waktu, dipakai dulu, baru diputuskan bagian berikutnya.' },
      ],
    },
  },
  {
    slug: { en: 'mobile-app-development', id: 'jasa-pembuatan-aplikasi-android-ios' },
    group: 'app',
    prices: [15_000_000, 35_000_000],
    tech: ['Flutter', 'Dart', 'Kotlin / Compose', 'Laravel', 'PostgreSQL', 'Codemagic CI'],
    related: ['coaltrack', 'adb-kit', 'varopay'],
    en: {
      label: 'Android & iOS apps',
      h1: 'Android & iOS app development',
      title: 'Android & iOS App Development',
      description: 'Android and iOS apps from one Flutter codebase, with the server, the admin panel and the store release. From IDR 15 million.',
      lede: 'One codebase for Android and iPhone, with the server, the admin panel and the release to the stores taken care of.',
      who: ['Companies with field staff who need to report from their phones.', 'Businesses whose customers come back often enough to want an app.', 'Founders with an idea that needs the camera, location or notifications.'],
      get: ['An app for Android and iPhone from one codebase', 'A server and an admin panel for your data', 'Work that continues without a signal, then syncs', 'Notifications, camera and location when they are needed', 'Help with the release on Google Play and the App Store'],
      extra: [
        { h: 'Proof: CoalTrack', p: ['CoalTrack is my own app for attendance and payroll in coal mining. It runs on Android and iPhone in seven languages and is available on the App Store. The case study shows how it was built and tested.'] },
        { h: 'Do you really need an app?', p: ['Often a website that works well on a phone is enough and costs less. I will tell you honestly when that is the case.'] },
      ],
      plans: [
        { name: 'Simple app', fit: 'For one main function, such as field reports or bookings.', items: ['Sign-in, one main function and notifications', 'Server and simple admin panel', 'Test version you can install during the work', 'Ready in about 5 to 8 weeks'] },
        { name: 'Full app', fit: 'For an app that becomes the core of the business.', items: ['Several functions and user roles', 'Works offline and syncs later', 'Automated tests before every release', 'Release on Google Play and the App Store'] },
      ],
      faq: [
        { q: 'Are the store fees included?', a: 'No. Google Play and Apple charge their own developer account fees, paid by you because the account is in your name. I help with the registration.' },
        { q: 'How long does the store review take?', a: 'That is decided by Google and Apple. New personal accounts on Google Play also have to run a closed test before release, so I include that time in the plan.' },
      ],
    },
    id: {
      label: 'Aplikasi Android & iOS',
      h1: 'Jasa pembuatan aplikasi Android dan iOS',
      title: 'Jasa Pembuatan Aplikasi Android dan iOS',
      description: 'Jasa pembuatan aplikasi Android dan iOS dengan Flutter, lengkap dengan server, panel admin, dan rilis ke toko aplikasi. Mulai Rp15 juta.',
      lede: 'Satu kode untuk Android dan iPhone, lengkap dengan server, panel admin, dan bantuan rilis ke toko aplikasi.',
      who: ['Perusahaan dengan karyawan lapangan yang perlu melapor dari HP.', 'Usaha yang pelanggannya sering kembali dan ingin punya aplikasi.', 'Pemilik ide yang butuh kamera, lokasi, atau notifikasi.'],
      get: ['Aplikasi Android dan iPhone dari satu kode', 'Server dan panel admin untuk data Anda', 'Tetap bisa dipakai tanpa sinyal, lalu tersinkron', 'Notifikasi, kamera, dan lokasi bila diperlukan', 'Bantuan rilis di Google Play dan App Store'],
      extra: [
        { h: 'Buktinya: CoalTrack', p: ['CoalTrack adalah aplikasi saya sendiri untuk absensi dan penggajian di tambang batu bara. Berjalan di Android dan iPhone dalam tujuh bahasa, dan sudah ada di App Store. Cara membuat dan mengujinya bisa dibaca di studi kasusnya.'] },
        { h: 'Apakah Anda benar-benar butuh aplikasi?', p: ['Sering kali website yang nyaman di HP sudah cukup dan biayanya lebih murah. Kalau begitu keadaannya, saya akan bilang terus terang.'] },
      ],
      plans: [
        { name: 'Aplikasi Sederhana', fit: 'Untuk satu fungsi utama, misalnya laporan lapangan atau pemesanan.', items: ['Login, satu fungsi utama, dan notifikasi', 'Server dan panel admin sederhana', 'Versi uji yang bisa dipasang selama pengerjaan', 'Selesai sekitar 5 sampai 8 minggu'] },
        { name: 'Aplikasi Lengkap', fit: 'Untuk aplikasi yang menjadi inti usaha.', items: ['Beberapa fungsi dan jenis pengguna', 'Tetap jalan tanpa sinyal, lalu tersinkron', 'Pengujian otomatis sebelum setiap rilis', 'Rilis di Google Play dan App Store'] },
      ],
      faq: [
        { q: 'Apakah biaya toko aplikasi sudah termasuk?', a: 'Belum. Google Play dan Apple punya biaya akun pengembang sendiri yang Anda bayar langsung, karena akunnya atas nama Anda. Saya bantu pendaftarannya.' },
        { q: 'Berapa lama pemeriksaan di toko aplikasi?', a: 'Itu ditentukan Google dan Apple. Akun pribadi baru di Google Play juga harus menjalani uji tertutup dulu sebelum rilis, jadi waktunya saya masukkan ke rencana.' },
      ],
    },
  },
  {
    slug: { en: 'saas-development', id: 'jasa-pembuatan-aplikasi-saas' },
    group: 'app',
    prices: [25_000_000, null],
    tech: ['Next.js', 'React', 'TypeScript', 'Supabase / PostgreSQL', 'Cloudflare Workers', 'Stripe / QRIS / Midtrans', 'Zod'],
    related: ['vensix', 'statsbuzz', 'venmail'],
    en: {
      label: 'SaaS & products',
      h1: 'SaaS & product development',
      title: 'SaaS & Product Development',
      description: 'SaaS products designed and built end to end: accounts, billing, admin dashboards and metered usage, from idea to paying users. From IDR 25 million.',
      lede: 'From an idea, or a stalled first version, to a product real users can sign up for and pay for.',
      who: ['Solo founders and small teams building their first SaaS.', 'Non-technical founders who need a technical owner for the build.', 'Products with a working prototype that needs to become production-grade.'],
      problems: ['You have the idea and the users but no one to own the engineering.', 'A prototype exists but it cannot handle real accounts, billing or growth.', 'Payments, subscriptions and usage limits are hard to get right and easy to get wrong.'],
      get: ['Accounts where each customer only sees their own data', 'Billing, subscriptions and metered usage with real payment providers', 'Admin dashboards and the tools you need on day two', 'An AI layer when the product needs one'],
      extra: [{ h: 'Proof: Vensix', p: ['Vensix is my own AI gateway. Customers top up a Rupiah balance and pay for what they use, measured per request. The billing, the limits and the handling of failures are described in the case study.'] }],
      plans: [
        { name: 'First version', fit: 'To test the idea with paying users.', items: ['Sign-up, one core function and payments', 'Admin dashboard', 'Scope kept small enough to finish', 'Ready in about 6 to 10 weeks'] },
        { name: 'Growth', fit: 'For products that already have users.', items: ['New features, speed and reliability', 'Planned and priced per stage'] },
      ],
      faq: [
        { q: 'Will you take a share instead of payment?', a: 'In general no. I work with a fixed scope and price, so the product stays fully yours.' },
        { q: 'What do I need to bring?', a: 'A clear problem, a few people who have that problem, and time to answer questions each week. I can help turn that into a plan.' },
      ],
    },
    id: {
      label: 'SaaS & produk digital',
      h1: 'Jasa pembuatan aplikasi SaaS',
      title: 'Jasa Pembuatan Aplikasi SaaS',
      description: 'Jasa pembuatan aplikasi SaaS dari ide sampai pengguna berbayar: akun, langganan, pembayaran, dan dashboard admin. Mulai Rp25 juta.',
      lede: 'Dari ide, atau versi awal yang terhenti, menjadi produk yang bisa didaftari dan dibayar pengguna sungguhan.',
      who: ['Pendiri dan tim kecil yang membangun SaaS pertamanya.', 'Pendiri tanpa latar belakang teknis yang butuh penanggung jawab teknis.', 'Produk yang prototipenya sudah ada dan perlu dibuat siap pakai.'],
      problems: ['Idenya ada, calon penggunanya ada, tetapi tidak ada yang mengerjakan teknisnya.', 'Prototipenya jadi, tetapi belum sanggup menangani akun, tagihan, dan pertumbuhan.', 'Pembayaran, langganan, dan batas pemakaian sulit dibuat benar dan mudah salah.'],
      get: ['Akun yang membuat tiap pelanggan hanya melihat datanya sendiri', 'Tagihan, langganan, dan pemakaian terukur dengan penyedia pembayaran sungguhan', 'Dashboard admin dan alat kerja setelah produk tayang', 'Fitur AI bila produknya memang membutuhkan'],
      extra: [{ h: 'Buktinya: Vensix', p: ['Vensix adalah gerbang AI buatan saya. Pelanggan mengisi saldo Rupiah, lalu membayar sesuai pemakaian yang dihitung per permintaan. Cara kerja tagihan, batas, dan penanganan gangguannya ada di studi kasus.'] }],
      plans: [
        { name: 'Versi Pertama', fit: 'Untuk menguji ide dengan pengguna berbayar.', items: ['Pendaftaran, satu fungsi inti, dan pembayaran', 'Dashboard admin', 'Cakupan dibuat cukup kecil supaya selesai', 'Selesai sekitar 6 sampai 10 minggu'] },
        { name: 'Pengembangan', fit: 'Untuk produk yang sudah punya pengguna.', items: ['Fitur baru, kecepatan, dan keandalan', 'Direncanakan dan dihargai per tahap'] },
      ],
      faq: [
        { q: 'Apakah bisa dibayar dengan bagi hasil atau saham?', a: 'Pada umumnya tidak. Saya bekerja dengan cakupan dan harga yang tetap, jadi produknya sepenuhnya milik Anda.' },
        { q: 'Apa yang perlu saya siapkan?', a: 'Masalah yang jelas, beberapa orang yang mengalaminya, dan waktu untuk menjawab pertanyaan setiap minggu. Dari situ saya bantu menyusun rencananya.' },
      ],
    },
  },
  {
    slug: { en: 'chatbot-development', id: 'jasa-pembuatan-bot-telegram-whatsapp-discord' },
    group: 'automation',
    prices: [1_000_000, 3_000_000, 4_000_000],
    tech: ['Telegram Bot API', 'WhatsApp Business API', 'Discord API', 'Python', 'Node.js', 'Cloudflare Workers', 'QRIS'],
    related: ['telegram-autoorder', 'wedding-saving', 'varopay'],
    en: {
      label: 'Telegram, WhatsApp & Discord bots',
      h1: 'Telegram, WhatsApp & Discord bot development',
      title: 'Telegram, WhatsApp & Discord Bot Development',
      description: 'Bots that answer customers, take orders and payments, and send reports on Telegram, WhatsApp and Discord. From IDR 1 million.',
      lede: 'A bot that answers, records orders and sends reports at 2 AM, while you sleep.',
      who: ['Shops that answer the same questions dozens of times a day.', 'Sellers of digital products who want orders to run on their own.', 'Communities and teams that need reminders, roles or daily reports.'],
      get: ['Menus and buttons that are easy to follow', 'Orders, payments and delivery without an admin', 'Notifications and reports to you or your team', 'An owner menu to change prices, stock and text', 'A log of what happened, so problems can be traced'],
      extra: [
        { h: 'Which platform fits?', list: ['Telegram: the most freedom and no fee per message. Best for automatic stores, notifications and internal tools.', 'WhatsApp: where most customers in Indonesia already are. I use the official WhatsApp Business API, and Meta charges its own message fees. I do not build on unofficial libraries for business numbers, because the number can be blocked.', 'Discord: best for communities, with roles, tickets, reminders and game or class servers.'] },
        { h: 'What my bots already do', p: ['My own Telegram store sells digital products around the clock: the buyer chooses, pays by QRIS and receives the item without an admin. The case study explains how two buyers are kept from getting the same stock.'] },
      ],
      plans: [
        { name: 'Simple bot', fit: 'Automatic answers, menus, reminders or notifications.', items: ['One platform', 'Up to 10 menus or commands', 'Ready in 3 to 5 working days'] },
        { name: 'Store or service bot', fit: 'Orders, bookings or digital products.', items: ['Product list, orders and stock', 'Automatic QRIS payments through VaroPay', 'Owner menu and daily report', 'Ready in 7 to 14 working days'] },
        { name: 'AI bot', fit: 'Answers questions from your own documents.', items: ['Answers based on your price list, rules or manual', 'Passes the chat to a person when it does not know', 'Monthly AI cost has a limit', 'Ready in 10 to 15 working days'] },
      ],
      faq: [
        { q: 'Where does the bot run?', a: 'On a server, so it does not need your computer or phone to stay on. The first month of the server is included. After that the cost depends on usage and is written in the quote.' },
        { q: 'Can one bot work on Telegram and WhatsApp?', a: 'Yes. The logic is shared and each platform gets its own connection, so a second platform costs less than a second bot.' },
        { q: 'Do you make bots for mass messages?', a: 'No. I do not build spam, account farming or anything that breaks the rules of the platform. Messages to customers who agreed to receive them are fine.' },
      ],
    },
    id: {
      label: 'Bot Telegram, WhatsApp & Discord',
      h1: 'Jasa pembuatan bot Telegram, WhatsApp, dan Discord',
      title: 'Jasa Pembuatan Bot Telegram, WhatsApp, dan Discord',
      description: 'Jasa pembuatan bot otomatis Telegram, WhatsApp, dan Discord: jawab pelanggan, terima pesanan dan QRIS, kirim laporan. Mulai Rp1 juta.',
      lede: 'Bot yang menjawab, mencatat pesanan, dan mengirim laporan jam 2 pagi, sementara Anda tidur.',
      who: ['Toko yang menjawab pertanyaan sama puluhan kali sehari.', 'Penjual produk digital yang ingin pesanannya berjalan sendiri.', 'Komunitas dan tim yang butuh pengingat, pengaturan peran, atau laporan harian.'],
      get: ['Menu dan tombol yang mudah diikuti', 'Pesanan, pembayaran, dan pengiriman tanpa admin', 'Notifikasi dan laporan ke Anda atau tim', 'Menu pemilik untuk mengubah harga, stok, dan teks', 'Catatan kejadian, jadi masalah bisa ditelusuri'],
      extra: [
        { h: 'Platform mana yang cocok?', list: ['Telegram: paling bebas dan tanpa biaya per pesan. Cocok untuk toko otomatis, notifikasi, dan alat internal.', 'WhatsApp: tempat kebanyakan pelanggan Indonesia berada. Saya memakai WhatsApp Business API resmi, dan Meta mengenakan biaya pesannya sendiri. Untuk nomor usaha, saya tidak memakai pustaka tidak resmi karena nomornya bisa diblokir.', 'Discord: cocok untuk komunitas, dengan pengaturan peran, tiket bantuan, pengingat, serta server game atau kelas.'] },
        { h: 'Yang sudah dikerjakan bot saya', p: ['Toko Telegram saya sendiri menjual produk digital sepanjang hari: pembeli memilih, membayar dengan QRIS, dan menerima barangnya tanpa admin. Studi kasusnya menjelaskan cara mencegah dua pembeli mendapat stok yang sama.'] },
      ],
      plans: [
        { name: 'Bot Sederhana', fit: 'Jawaban otomatis, menu, pengingat, atau notifikasi.', items: ['Satu platform', 'Sampai 10 menu atau perintah', 'Selesai 3 sampai 5 hari kerja'] },
        { name: 'Bot Toko atau Layanan', fit: 'Pesanan, pemesanan jadwal, atau produk digital.', items: ['Daftar produk, pesanan, dan stok', 'QRIS otomatis lewat VaroPay', 'Menu pemilik dan laporan harian', 'Selesai 7 sampai 14 hari kerja'] },
        { name: 'Bot AI', fit: 'Menjawab pertanyaan dari dokumen Anda sendiri.', items: ['Jawaban berdasarkan daftar harga, aturan, atau panduan Anda', 'Meneruskan chat ke manusia saat tidak tahu', 'Biaya AI bulanan dibatasi', 'Selesai 10 sampai 15 hari kerja'] },
      ],
      faq: [
        { q: 'Botnya berjalan di mana?', a: 'Di server, jadi komputer atau HP Anda tidak perlu terus menyala. Server bulan pertama sudah termasuk. Setelah itu biayanya mengikuti pemakaian dan ditulis di penawaran.' },
        { q: 'Apakah satu bot bisa untuk Telegram dan WhatsApp?', a: 'Bisa. Isinya dipakai bersama dan tiap platform punya sambungannya sendiri, jadi platform kedua lebih murah daripada membuat bot baru.' },
        { q: 'Apakah melayani bot kirim pesan massal?', a: 'Tidak. Saya tidak membuat spam, ternak akun, atau hal lain yang melanggar aturan platform. Pesan ke pelanggan yang memang setuju menerimanya boleh.' },
      ],
    },
  },
  {
    slug: { en: 'ai-automation', id: 'jasa-integrasi-ai-otomasi' },
    group: 'automation',
    prices: [5_000_000, null],
    tech: ['Claude / GPT / Gemini APIs', 'OpenAI-compatible gateways', 'Python / FastAPI', 'Cloudflare Workers', 'Webhooks', 'Google Sheets API'],
    related: ['vensix', 'deus', 'ai-job-copilot'],
    en: {
      label: 'AI & automation',
      h1: 'AI integration & workflow automation',
      title: 'AI Integration & Automation',
      description: 'AI features for existing products and automation of manual work: document extraction, summaries, agents and webhook pipelines. From IDR 5 million.',
      lede: 'Add AI that behaves in production, and automate the repetitive work your team still does by hand.',
      who: ['Teams that want real AI features in their product, not a demo that breaks under load.', 'Businesses still copying data between tools and sending reminders by hand.', 'Founders who want predictable AI cost and behaviour.'],
      problems: ['AI features that work in a demo but invent answers, leak keys or blow the budget in production.', 'Hours lost every week to steps a machine should handle.', 'No view of what the model does or what it costs.'],
      get: ['AI features such as chat, extraction and summaries, with a fallback when a model fails', 'Cost measured per request, with limits', 'Workflows in clear steps that can be tested', 'Webhook pipelines between your tools, with a history of every step'],
      extra: [{ h: 'Work that is worth automating', list: ['Reading invoices, forms or other documents into a spreadsheet', 'Sorting and answering incoming email', 'Daily summaries from several systems', 'Copying orders from a marketplace to your own records'] }],
      plans: [
        { name: 'One automation', fit: 'For one repeated task with a clear input and output.', items: ['A trial on your real data first', 'Connection to the tools you use', 'Report when something fails', 'Ready in about 2 to 3 weeks'] },
        { name: 'AI inside your product', fit: 'For applications that already run.', items: ['Design, limits and cost planning', 'Tests with real examples before release', 'Priced after looking at your system'] },
      ],
      faq: [
        { q: 'Is our data used to train the AI?', a: 'That depends on the provider and the plan. I choose options that do not train on your data when they are available, and I write in the quote which provider is used.' },
        { q: 'Can the AI be wrong?', a: 'Yes. That is why important results are checked by a rule or a person, and the system says so when it is not sure.' },
      ],
    },
    id: {
      label: 'AI & otomasi',
      h1: 'Jasa integrasi AI dan otomasi pekerjaan',
      title: 'Jasa Integrasi AI dan Otomasi',
      description: 'Jasa integrasi AI dan otomasi: baca dokumen, ringkas laporan, balas email, dan sambungkan aplikasi yang sudah dipakai. Mulai Rp5 juta.',
      lede: 'Tambahkan AI yang bisa diandalkan, dan otomatiskan pekerjaan berulang yang masih dikerjakan tangan.',
      who: ['Tim yang ingin fitur AI sungguhan di produknya, yang tidak rusak saat ramai dipakai.', 'Usaha yang masih menyalin data antaraplikasi dan mengirim pengingat satu per satu.', 'Pendiri yang ingin biaya dan perilaku AI-nya bisa diperkirakan.'],
      problems: ['Fitur AI bagus saat demo, tetapi mengarang jawaban, membocorkan kunci, atau menghabiskan anggaran saat dipakai.', 'Berjam-jam setiap minggu habis untuk langkah yang bisa dikerjakan mesin.', 'Tidak ada yang tahu apa yang dikerjakan AI dan berapa biayanya.'],
      get: ['Fitur AI seperti chat, pembacaan dokumen, dan ringkasan, dengan cadangan saat satu model gagal', 'Biaya dihitung per permintaan dan dibatasi', 'Alur kerja dengan langkah yang jelas dan bisa diuji', 'Sambungan antaraplikasi dengan riwayat setiap langkah'],
      extra: [{ h: 'Pekerjaan yang layak diotomatiskan', list: ['Membaca faktur, formulir, atau dokumen lain ke dalam tabel', 'Memilah dan membalas email masuk', 'Ringkasan harian dari beberapa sistem', 'Menyalin pesanan dari marketplace ke catatan Anda'] }],
      plans: [
        { name: 'Satu Otomasi', fit: 'Untuk satu pekerjaan berulang dengan masukan dan hasil yang jelas.', items: ['Uji coba dulu dengan data asli Anda', 'Tersambung ke aplikasi yang sudah dipakai', 'Laporan saat ada yang gagal', 'Selesai sekitar 2 sampai 3 minggu'] },
        { name: 'AI di Dalam Produk', fit: 'Untuk aplikasi yang sudah berjalan.', items: ['Rancangan, batas, dan rencana biaya', 'Pengujian dengan contoh nyata sebelum dipakai', 'Harga setelah melihat sistem Anda'] },
      ],
      faq: [
        { q: 'Apakah data kami dipakai untuk melatih AI?', a: 'Tergantung penyedia dan paketnya. Saya memilih layanan yang tidak melatih modelnya dengan data Anda bila tersedia, dan penyedia yang dipakai saya tulis di penawaran.' },
        { q: 'Apakah AI bisa salah?', a: 'Bisa. Karena itu hasil yang penting diperiksa oleh aturan atau manusia, dan sistemnya memberi tahu saat tidak yakin.' },
      ],
    },
  },
  {
    slug: { en: 'cli-tools-automation-scripts', id: 'jasa-pembuatan-tools-cli-script' },
    group: 'automation',
    prices: [750_000, 2_500_000],
    tech: ['Python', 'Node.js', 'Bash / PowerShell', 'Docker', 'GitHub Actions', 'Linux / Windows / macOS'],
    related: ['adb-kit', 'systemguard', 'devsec-toolbox'],
    en: {
      label: 'CLI tools & scripts',
      h1: 'CLI tools & automation scripts',
      title: 'CLI Tools & Automation Scripts',
      description: 'Command-line tools and scripts for backups, file processing, data collection, servers and releases. Documented and tested. From IDR 750,000.',
      lede: 'Small tools that do one boring job correctly, every time, with one command.',
      who: ['IT staff who repeat the same steps on many computers or servers.', 'Developers who need an internal tool but have no time to build it.', 'Offices with hundreds of files to rename, convert or combine.'],
      get: ['A tool for Windows, Linux or macOS', 'A preview mode, so you see the changes before they happen', 'Clear messages when something goes wrong', 'A short written guide with examples', 'The full source code'],
      extra: [
        { h: 'Examples', list: ['Automatic backups to cloud storage, with a report', 'Combining hundreds of Excel or PDF files', 'Checking many servers or websites and sending an alert', 'Preparing a new computer or server with one command', 'Build and release steps for a development team'] },
        { h: 'Proof you can read', p: ['My tools adb-kit (cleaning up Android phones) and SystemGuard (checking a computer) are public on GitHub, so you can judge the code before you order.'] },
      ],
      plans: [
        { name: 'Script', fit: 'For one job with a clear start and finish.', items: ['One main function', 'Short guide', 'Ready in 2 to 4 working days'] },
        { name: 'CLI tool', fit: 'For a tool used by a team.', items: ['Several commands and a settings file', 'Automated tests', 'Installer or package for your system', 'Ready in 7 to 14 working days'] },
      ],
      faq: [
        { q: 'Do you build scrapers?', a: 'Yes, for public data and within the rules of the website. I do not collect personal data, get around logins or bypass CAPTCHAs.' },
        { q: 'We have no IT staff. Can we still use it?', a: 'Yes. I can make the tool run on a schedule or from a double click, and show you once by video call.' },
      ],
    },
    id: {
      label: 'Tools CLI & script',
      h1: 'Jasa pembuatan tools CLI dan script otomasi',
      title: 'Jasa Pembuatan Tools CLI dan Script Otomasi',
      description: 'Jasa pembuatan tools CLI dan script untuk backup, olah file, ambil data, server, dan rilis. Ada panduan dan kode lengkap. Mulai Rp750 ribu.',
      lede: 'Alat kecil yang mengerjakan satu tugas membosankan dengan benar, setiap kali, cukup dengan satu perintah.',
      who: ['Staf IT yang mengulang langkah sama di banyak komputer atau server.', 'Programmer yang butuh alat internal tetapi tidak sempat membuatnya.', 'Kantor dengan ratusan file yang perlu diganti nama, diubah, atau digabung.'],
      get: ['Alat untuk Windows, Linux, atau macOS', 'Mode pratinjau, jadi perubahannya terlihat sebelum dijalankan', 'Pesan yang jelas saat ada yang salah', 'Panduan singkat beserta contohnya', 'Kode program lengkap'],
      extra: [
        { h: 'Contohnya', list: ['Backup otomatis ke penyimpanan cloud, lengkap dengan laporan', 'Menggabungkan ratusan file Excel atau PDF', 'Memeriksa banyak server atau website, lalu mengirim peringatan', 'Menyiapkan komputer atau server baru dengan satu perintah', 'Langkah build dan rilis untuk tim programmer'] },
        { h: 'Bukti yang bisa dibaca', p: ['Alat buatan saya, adb-kit (membersihkan HP Android) dan SystemGuard (memeriksa komputer), terbuka di GitHub. Anda bisa menilai kodenya sebelum memesan.'] },
      ],
      plans: [
        { name: 'Script', fit: 'Untuk satu pekerjaan dengan awal dan akhir yang jelas.', items: ['Satu fungsi utama', 'Panduan singkat', 'Selesai 2 sampai 4 hari kerja'] },
        { name: 'Tools CLI', fit: 'Untuk alat yang dipakai satu tim.', items: ['Beberapa perintah dan berkas pengaturan', 'Pengujian otomatis', 'Pemasang atau paket untuk sistem Anda', 'Selesai 7 sampai 14 hari kerja'] },
      ],
      faq: [
        { q: 'Apakah menerima pembuatan scraper?', a: 'Ya, untuk data publik dan sesuai aturan websitenya. Saya tidak mengumpulkan data pribadi, menembus login, atau melewati CAPTCHA.' },
        { q: 'Kami tidak punya staf IT. Apakah tetap bisa dipakai?', a: 'Bisa. Alatnya bisa dibuat berjalan terjadwal atau cukup klik dua kali, dan saya tunjukkan sekali lewat panggilan video.' },
      ],
    },
  },
  {
    slug: { en: 'website-maintenance', id: 'jasa-maintenance-website' },
    group: 'care',
    prices: [300_000, 500_000],
    monthly: [0],
    tech: ['PHP / Laravel', 'Next.js', 'Node.js', 'Cloudflare', 'cPanel hosting', 'Linux servers'],
    related: ['varo-store', 'makmur-motor', 'systemguard'],
    en: {
      label: 'Maintenance & repair',
      h1: 'Website maintenance & repair',
      title: 'Website Maintenance & Repair',
      description: 'Website maintenance and repair: updates, backups, monitoring, slow pages, errors and hacked sites. From IDR 300,000 per month.',
      lede: 'For websites that are already live and need someone who makes sure they stay that way.',
      who: ['Owners whose previous developer can no longer be reached.', 'Websites that are slow, show errors or were hacked.', 'Businesses that want one person to call when something breaks.'],
      get: ['Regular updates and backups outside the server', 'Monitoring, with a message when the site goes down', 'Small text and image changes', 'A short monthly report', 'Reminders before the domain and hosting expire'],
      extra: [{ h: 'If your website was hacked', p: ['Do not delete anything yet. Change the passwords of the hosting, the admin page and the email, then contact me. I make a copy first, find how they got in, clean the site and close the gap. The steps are written down, so you know what happened.'] }],
      plans: [
        { name: 'Monthly care', fit: 'For a website that must stay online.', items: ['Updates, backups and monitoring', 'Up to 2 hours of small changes per month', 'No long contract, stop any month'] },
        { name: 'One-time repair', fit: 'For an error, a slow page or a move to new hosting.', items: ['Free first look and a written price', 'A copy of the site before any change', 'Explanation of the cause'] },
      ],
      faq: [
        { q: 'Do you also maintain websites built by others?', a: 'Yes. I look at the site first, because some old websites are cheaper to rebuild than to repair. I will tell you which one it is.' },
        { q: 'What access do you need?', a: 'Access to the hosting or admin page, through a separate account that you can remove at any time. Please do not send passwords in a group chat.' },
      ],
    },
    id: {
      label: 'Perawatan & perbaikan',
      h1: 'Jasa maintenance dan perbaikan website',
      title: 'Jasa Maintenance dan Perbaikan Website',
      description: 'Jasa maintenance dan perbaikan website: pembaruan, backup, pemantauan, website lambat, error, atau diretas. Mulai Rp300 ribu per bulan.',
      lede: 'Untuk website yang sudah tayang dan butuh orang yang memastikan semuanya tetap berjalan.',
      who: ['Pemilik yang pembuat website lamanya sudah tidak bisa dihubungi.', 'Website yang lambat, error, atau pernah diretas.', 'Usaha yang ingin punya satu orang untuk dihubungi saat ada masalah.'],
      get: ['Pembaruan rutin dan backup di luar server', 'Pemantauan, dengan pesan saat website mati', 'Perubahan kecil pada teks dan gambar', 'Laporan singkat setiap bulan', 'Pengingat sebelum domain dan hosting habis'],
      extra: [{ h: 'Kalau website Anda diretas', p: ['Jangan hapus apa pun dulu. Ganti password hosting, halaman admin, dan email, lalu hubungi saya. Saya buat salinannya dulu, mencari jalan masuknya, membersihkan website, dan menutup celahnya. Langkahnya saya catat, jadi Anda tahu apa yang terjadi.'] }],
      plans: [
        { name: 'Perawatan Bulanan', fit: 'Untuk website yang harus selalu bisa dibuka.', items: ['Pembaruan, backup, dan pemantauan', 'Perubahan kecil sampai 2 jam per bulan', 'Tanpa kontrak panjang, bisa berhenti kapan saja'] },
        { name: 'Perbaikan Sekali', fit: 'Untuk error, halaman lambat, atau pindah hosting.', items: ['Pemeriksaan awal gratis dan harga tertulis', 'Website disalin dulu sebelum diubah', 'Penjelasan penyebabnya'] },
      ],
      faq: [
        { q: 'Apakah menerima website buatan orang lain?', a: 'Ya. Saya periksa dulu, karena sebagian website lama lebih murah dibuat ulang daripada diperbaiki. Saya beri tahu mana yang lebih masuk akal.' },
        { q: 'Akses apa yang diperlukan?', a: 'Akses ke hosting atau halaman admin, lewat akun terpisah yang bisa Anda hapus kapan saja. Mohon jangan mengirim password di grup chat.' },
      ],
    },
  },
  {
    slug: { en: 'website-security-check', id: 'jasa-cek-keamanan-website' },
    group: 'care',
    prices: [2_000_000, null],
    tech: ['OWASP Top 10', 'Burp Suite', 'TLS & DNS checks', 'Dependency scanning'],
    related: ['devsec-toolbox', 'phishing-forensics', 'pg-scam-investigation'],
    en: {
      label: 'Security check',
      h1: 'Website security check',
      title: 'Website Security Check',
      description: 'Website and web app security checks based on the OWASP Top 10, with a report you can act on and a free retest. From IDR 2 million.',
      lede: 'Find the weak spots before somebody else does, and get a report that your developer can act on.',
      who: ['Stores and applications that keep customer data or payments.', 'Products that are about to launch.', 'Companies asked by a client or partner to show that they were tested.'],
      get: ['A test of sign-in, access rights, forms and payments', 'Findings ordered by risk, with proof and steps to repeat them', 'A clear explanation of how to fix each one', 'One free retest after the fixes'],
      extra: [
        { h: 'Rules I always follow', list: ['Only with written permission from the owner of the system', 'On a test copy when there is one, at an agreed time', 'No tests that can take the site down', 'Customer data that I happen to see is not copied', 'The report goes only to you'] },
        { h: 'Background', p: ['I did freelance penetration testing for clients on Upwork from July 2023 to January 2024, and I publish forensic write-ups of phishing and scam networks. I do not hold an OSCP or similar licence, so please choose a certified firm if your auditor asks for one.'] },
      ],
      plans: [
        { name: 'Standard check', fit: 'For a website or a small application.', items: ['Up to 15 pages and 2 user roles', 'Report in Indonesian or English', 'Ready in 5 to 7 working days'] },
        { name: 'Application and API', fit: 'For larger systems with many roles.', items: ['Scope agreed in writing', 'Discussion of the results by video call'] },
      ],
      faq: [
        { q: 'Can you test a website that is not mine?', a: 'No. Without permission from the owner that is against the law, even when the intention is good.' },
        { q: 'Does a clean report mean the site is safe?', a: 'It means no problem was found within the scope and time that we agreed on. New features and updates need a new check.' },
      ],
    },
    id: {
      label: 'Cek keamanan',
      h1: 'Jasa cek keamanan website',
      title: 'Jasa Cek Keamanan Website',
      description: 'Jasa cek keamanan website dan aplikasi berdasarkan OWASP Top 10, dengan laporan yang mudah ditindaklanjuti dan uji ulang gratis. Mulai Rp2 juta.',
      lede: 'Temukan titik lemahnya sebelum orang lain, dan dapatkan laporan yang bisa langsung dikerjakan programmer Anda.',
      who: ['Toko dan aplikasi yang menyimpan data pelanggan atau pembayaran.', 'Produk yang sebentar lagi diluncurkan.', 'Perusahaan yang diminta klien atau mitra untuk menunjukkan hasil pengujian.'],
      get: ['Pengujian login, hak akses, formulir, dan pembayaran', 'Temuan yang diurutkan menurut risiko, lengkap dengan bukti dan langkah mengulanginya', 'Penjelasan cara memperbaiki setiap temuan', 'Satu kali uji ulang gratis setelah diperbaiki'],
      extra: [
        { h: 'Aturan yang selalu saya pegang', list: ['Hanya dengan izin tertulis dari pemilik sistem', 'Di salinan uji bila ada, pada waktu yang disepakati', 'Tanpa pengujian yang bisa membuat website mati', 'Data pelanggan yang kebetulan terlihat tidak disalin', 'Laporannya hanya untuk Anda'] },
        { h: 'Latar belakang saya', p: ['Saya mengerjakan penetration testing lepas untuk klien di Upwork dari Juli 2023 sampai Januari 2024, dan menerbitkan hasil penelusuran jaringan phishing serta penipuan. Saya tidak memegang lisensi OSCP atau sejenisnya. Kalau auditor Anda mensyaratkan itu, pilihlah perusahaan yang bersertifikat.'] },
      ],
      plans: [
        { name: 'Pemeriksaan Standar', fit: 'Untuk website atau aplikasi kecil.', items: ['Sampai 15 halaman dan 2 jenis pengguna', 'Laporan berbahasa Indonesia atau Inggris', 'Selesai 5 sampai 7 hari kerja'] },
        { name: 'Aplikasi dan API', fit: 'Untuk sistem yang lebih besar dengan banyak jenis pengguna.', items: ['Cakupan disepakati tertulis', 'Pembahasan hasil lewat panggilan video'] },
      ],
      faq: [
        { q: 'Bisakah menguji website yang bukan milik saya?', a: 'Tidak. Tanpa izin pemiliknya, itu melanggar hukum walaupun niatnya baik.' },
        { q: 'Kalau laporannya bersih, apakah website pasti aman?', a: 'Artinya tidak ada masalah yang ditemukan dalam cakupan dan waktu yang disepakati. Fitur baru dan pembaruan perlu diperiksa lagi.' },
      ],
    },
  },
];

export const groups = [
  { key: 'website', en: 'Websites', id: 'Website' },
  { key: 'app', en: 'Applications', id: 'Aplikasi' },
  { key: 'automation', en: 'Bots, AI & automation', id: 'Bot, AI & otomasi' },
  { key: 'care', en: 'Care & security', id: 'Perawatan & keamanan' },
] as const;

export const servicePath = (s: Service, lang: 'en' | 'id') => (lang === 'id' ? `/id/${s.slug.id}/` : `/services/${s.slug.en}/`);

/** "from IDR 1.5 million" / "mulai Rp1,5 juta" */
export function priceText(min: number | null, lang: 'en' | 'id', monthly = false): string {
  if (min === null) return lang === 'id' ? 'lewat penawaran' : 'by quote';
  const million = min >= 1_000_000;
  const n = (million ? min / 1_000_000 : lang === 'id' ? min / 1000 : min).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US');
  const amount = lang === 'id' ? `Rp${n} ${million ? 'juta' : 'ribu'}` : `IDR ${n}${million ? ' million' : ''}`;
  return (lang === 'id' ? 'mulai ' : 'from ') + amount + (monthly ? (lang === 'id' ? ' per bulan' : ' per month') : '');
}

export const planPrice = (s: Service, i: number, lang: 'en' | 'id') => priceText(s.prices[i], lang, s.monthly?.includes(i));
