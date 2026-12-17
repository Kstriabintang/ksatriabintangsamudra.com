// Indonesian menu and footer. Links go through localize(), so a page without a translation opens in English.
import type { NavGroup } from '../nav';

export const navGroupsId: NavGroup[] = [
  {
    id: 'work', label: 'Jasa', blurb: 'Yang bisa saya kerjakan, harga, dan contohnya.', layout: 'grid',
    items: [
      { label: 'Semua jasa', desc: 'Website, aplikasi, bot, AI', href: '/services/', icon: 'briefcase' },
      { label: 'Harga', desc: 'Daftar harga lengkap', href: '/pricing/', icon: 'credit-card' },
      { label: 'Toko online', desc: 'Katalog, keranjang, QRIS', href: '/services/ecommerce-development/', icon: 'folder' },
      { label: 'Company profile', desc: 'Website resmi perusahaan', href: '/services/company-profile-website/', icon: 'globe' },
      { label: 'Bot otomatis', desc: 'Telegram, WhatsApp, Discord', href: '/services/chatbot-development/', icon: 'bot' },
      { label: 'Aplikasi internal', desc: 'Pengganti Excel yang tercecer', href: '/services/web-development/', icon: 'layers' },
    ],
  },
  {
    id: 'writing', label: 'Hasil kerja', blurb: 'Proyek yang bisa langsung dibuka.', layout: 'grid',
    items: [
      { label: 'Proyek', desc: 'Semua hasil kerja', href: '/projects/', icon: 'folder' },
      { label: 'Demo langsung', desc: 'Coba aplikasinya (Inggris)', href: '/demos/', icon: 'sparkles' },
      { label: 'Artikel', desc: 'Catatan teknis (Inggris)', href: '/blog/', icon: 'file' },
      { label: 'GitHub', desc: '30+ repo publik', href: 'https://github.com/Kstriabintang', icon: 'github', external: true },
    ],
  },
  {
    id: 'about', label: 'Tentang', layout: 'grid',
    items: [
      { label: 'Tentang saya', desc: 'Siapa saya', href: '/about/', icon: 'user' },
      { label: 'CV', desc: 'Web dan PDF (Inggris)', href: '/resume/', icon: 'file' },
      { label: 'Sertifikat', desc: 'Daftar sertifikat (Inggris)', href: '/certifications/', icon: 'check' },
      { label: 'Kontak', desc: 'Kirim pesan', href: '/#contact', icon: 'mail' },
    ],
  },
];

export const footerColumnsId = [
  { title: 'Website', links: [
    { label: 'Toko online', href: '/services/ecommerce-development/' },
    { label: 'Company profile', href: '/services/company-profile-website/' },
    { label: 'Portfolio pribadi', href: '/services/portfolio-website/' },
    { label: 'Landing page', href: '/services/landing-page/' },
  ] },
  { title: 'Aplikasi & bot', links: [
    { label: 'Aplikasi internal', href: '/services/web-development/' },
    { label: 'Android & iOS', href: '/services/mobile-app-development/' },
    { label: 'Bot otomatis', href: '/services/chatbot-development/' },
    { label: 'Tools CLI & script', href: '/services/cli-tools-automation-scripts/' },
  ] },
  { title: 'Informasi', links: [
    { label: 'Semua jasa', href: '/services/' },
    { label: 'Harga', href: '/pricing/' },
    { label: 'Proyek', href: '/projects/' },
    { label: 'Tentang saya', href: '/about/' },
  ] },
  { title: 'Lainnya', links: [
    { label: 'Kontak', href: '/#contact' },
    { label: 'Artikel (Inggris)', href: '/blog/' },
    { label: 'CV (Inggris)', href: '/resume/' },
    { label: 'Privasi (Inggris)', href: '/privacy/' },
  ] },
];
