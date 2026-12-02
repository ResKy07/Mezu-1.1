"use client";

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

type Language = 'id' | 'en';
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (text: string) => string };

const translations: Record<string, string> = {
  'with good thinking.': 'dari pemikiran yang matang.',
  'you’re': 'sedang Anda',
  'imagining.': 'bayangkan.',
  'the finished picture.': 'hasil akhirnya.',
  'a journey.': 'perjalanannya.',
  'Jakarta, Indonesia': 'Jakarta, Indonesia',
  'Bogor, West Java': 'Bogor, Jawa Barat',
  'Brief & survey': 'Brief & survei',
  'Concept design': 'Desain konsep',
  'Design development': 'Pengembangan desain',
  'Production / construction': 'Produksi / konstruksi',
  'Installation': 'Instalasi',
  'Updated: DD Month YYYY': 'Diperbarui: DD Bulan YYYY',
  'Placeholder entry. Replace with the real project summary and progress.': 'Entri contoh. Ganti dengan ringkasan dan progres proyek sebenarnya.',
  'Placeholder entry. Add design revisions, site updates, and milestones.': 'Entri contoh. Tambahkan revisi desain, pembaruan lokasi, dan pencapaian proyek.',
  'Placeholder entry. Add final photos and handover information.': 'Entri contoh. Tambahkan foto akhir dan informasi serah terima.',
  'STUDIO / TEAM IMAGE': 'FOTO STUDIO / TIM',
  'Add progress photo here': 'Tambahkan foto progres di sini',
  'Residential Interior — Project A': 'Interior Hunian — Proyek A',
  'Commercial Space — Project B': 'Ruang Komersial — Proyek B',
  'Custom Furniture — Project C': 'Furnitur Kustom — Proyek C',
  'Creating spaces.': 'Menciptakan ruang.',
  'Building experiences.': 'Membangun pengalaman.',
  'Video': 'Video',
  'Replace with your official email address': 'Ganti dengan alamat email resmi Anda',
  'Milestone': 'Tahap',
  'of 6': 'dari 6',
  'Documentation entry': 'Entri dokumentasi',
  'Use this page as a living project log. Update the status, percentage, dates, notes, and images as work moves forward. All entries below are sample placeholders, not confirmed MEZU projects.': 'Gunakan halaman ini sebagai jurnal proyek yang terus diperbarui. Perbarui status, persentase, tanggal, catatan, dan gambar seiring berjalannya pekerjaan. Semua entri di bawah adalah contoh, bukan proyek MEZU yang telah dikonfirmasi.',
  'Follow the work as it happens. This page is designed to document project milestones, site progress, and the details behind each finished space.': 'Ikuti pekerjaan seiring proses berlangsung. Halaman ini mendokumentasikan pencapaian proyek, progres lapangan, dan detail di balik setiap ruang yang selesai.',
  'To publish a real update, edit the project entries in src/app/documentation/page.tsx. Replace the sample text, progress values, dates, and image placeholders. For a larger site, this data can later be moved into a CMS so the team can update it without editing code.': 'Untuk menerbitkan pembaruan, edit entri proyek di src/app/documentation/page.tsx. Ganti teks contoh, nilai progres, tanggal, dan placeholder gambar. Untuk situs yang lebih besar, data ini nantinya dapat dipindahkan ke CMS agar tim dapat memperbaruinya tanpa mengedit kode.',
  'We believe a successful space balances purpose, character, and detail. Our process is collaborative: understand the brief, explore the possibilities, develop the design, and carry it through with care. Replace this paragraph with MEZU’s approved company story and values.': 'Kami percaya ruang yang baik menyeimbangkan tujuan, karakter, dan detail. Proses kami kolaboratif: memahami kebutuhan, mengeksplorasi kemungkinan, mengembangkan desain, dan mewujudkannya dengan cermat. Ganti paragraf ini dengan cerita dan nilai perusahaan MEZU yang telah disetujui.',
  'All rights reserved.': 'Hak cipta dilindungi.', 'IMAGE SLOT': 'SLOT GAMBAR', 'PROJECT': 'PROYEK', 'Replace: /public/images/studio.jpg': 'Ganti: /public/images/studio.jpg',
  'About': 'Tentang',
  'Services': 'Layanan',
  'Projects': 'Proyek',
  'Documentation': 'Dokumentasi',
  'Contact': 'Kontak',
  'Let’s Talk': 'Mari Bicara',
  'Explore Projects': 'Jelajahi Proyek',
  'Contact Us': 'Hubungi Kami',
  'ARCHITECTURE · INTERIOR · CONTRACTOR': 'ARSITEKTUR · INTERIOR · KONTRAKTOR',
  'MEZU brings architecture, interior design, furniture, and construction together to create spaces that inspire the way you live and work.': 'MEZU menyatukan arsitektur, desain interior, furnitur, dan konstruksi untuk menciptakan ruang yang menginspirasi cara Anda hidup dan bekerja.',
  'WHO WE ARE': 'TENTANG KAMI',
  'Thoughtful design. Meaningful spaces.': 'Desain penuh makna. Ruang yang berarti.',
  'We believe every space has a story. Through thoughtful planning, creative design, and careful execution, MEZU turns ideas into spaces with purpose.': 'Kami percaya setiap ruang memiliki cerita. Melalui perencanaan matang, desain kreatif, dan pengerjaan cermat, MEZU mengubah ide menjadi ruang yang bermakna.',
  'WHAT WE DO': 'APA YANG KAMI KERJAKAN',
  'Our Expertise': 'Keahlian Kami',
  'Architecture': 'Arsitektur',
  'Interior Design': 'Desain Interior',
  'Furniture': 'Furnitur',
  'Contractor': 'Kontraktor',
  'Designing spaces with character and purpose.': 'Merancang ruang dengan karakter dan tujuan.',
  'Creating interiors that balance beauty and function.': 'Menciptakan interior yang menyeimbangkan keindahan dan fungsi.',
  'Thoughtful details that complete every space.': 'Detail yang dipikirkan matang untuk melengkapi setiap ruang.',
  'Bringing concepts to life through quality execution.': 'Mewujudkan konsep melalui pengerjaan berkualitas.',
  'Your vision deserves the right space.': 'Visi Anda layak mendapatkan ruang terbaik.',
  'Discover our work and follow the process behind every project.': 'Jelajahi karya kami dan ikuti proses di balik setiap proyek.',
  'View Documentation': 'Lihat Dokumentasi',
  'SELECTED WORK / PORTFOLIO': 'KARYA PILIHAN / PORTOFOLIO',
  'Spaces made': 'Ruang yang dirancang',
  'with': 'dengan',
  'purpose.': 'tujuan.',
  'A selection of MEZU projects. Replace each image with your own project photography.': 'Pilihan proyek MEZU. Ganti setiap gambar dengan foto proyek Anda.',
  'Residential': 'Residensial',
  'Kitchen Set / Custom Furniture': 'Kitchen Set / Furnitur Kustom',
  'Commercial': 'Komersial',
  'Interior Café': 'Interior Kafe',
  'Master Bedroom': 'Kamar Tidur Utama',
  'Religious Space': 'Ruang Ibadah',
  'Musholla': 'Musala',
  'Renovation': 'Renovasi',
  'Residential Renovation': 'Renovasi Hunian',
  'Bunk Bed': 'Tempat Tidur Tingkat',
  'CONTACT / START A PROJECT': 'KONTAK / MULAI PROYEK',
  'Tell us what': 'Ceritakan apa yang',
  'Have a space to build, renovate, or rethink? Tell us a little about it and let’s start a conversation.': 'Punya ruang yang ingin dibangun, direnovasi, atau ditata ulang? Ceritakan sedikit kepada kami dan mari mulai percakapan.',
  'GET IN TOUCH': 'HUBUNGI KAMI',
  'Depok, West Java': 'Depok, Jawa Barat',
  'Serving projects across Indonesia': 'Melayani proyek di seluruh Indonesia',
  'PROJECT ENQUIRY': 'PERTANYAAN PROYEK',
  'Connect with MEZU through Instagram, or replace this panel with your preferred WhatsApp number and enquiry form.': 'Hubungi MEZU melalui Instagram, atau ganti panel ini dengan nomor WhatsApp dan formulir pertanyaan pilihan Anda.',
  'Message MEZU': 'Kirim Pesan ke MEZU',
  'THE STUDIO / ABOUT MEZU': 'STUDIO / TENTANG MEZU',
  'Good spaces begin': 'Ruang yang baik dimulai',
  'MEZU is an architecture, interior design, furniture, and contractor studio based in Depok, West Java — working with clients across Indonesia.': 'MEZU adalah studio arsitektur, desain interior, furnitur, dan kontraktor yang berbasis di Depok, Jawa Barat — melayani klien di seluruh Indonesia.',
  'OUR APPROACH': 'PENDEKATAN KAMI',
  'Thoughtful by design.': 'Dirancang dengan penuh pertimbangan.',
  'CAPABILITIES': 'KAPABILITAS',
  'What we': 'Apa yang kami',
  'bring': 'hadirkan',
  'to the table.': 'untuk Anda.',
  'A connected set of services to take your project from concept to completion.': 'Layanan terpadu untuk membawa proyek Anda dari konsep hingga selesai.',
  'Building concepts, spatial planning, and architectural development.': 'Konsep bangunan, perencanaan ruang, dan pengembangan arsitektur.',
  'Custom kitchen sets, wardrobes, beds, and made-to-measure furniture.': 'Kitchen set, lemari, tempat tidur, dan furnitur kustom sesuai ukuran.',
  'Contractor & Renovation': 'Kontraktor & Renovasi',
  'Project execution, renovation, and interior fit-out.': 'Pelaksanaan proyek, renovasi, dan pengerjaan interior.',
  'Residential, commercial, hospitality, and workspaces.': 'Hunian, komersial, hospitality, dan ruang kerja.',
  'THE PROCESS / PROJECT JOURNAL': 'PROSES / JURNAL PROYEK',
  'Progress, not just': 'Proses, bukan hanya',
  'HOW TO READ THIS PAGE': 'CARA MEMBACA HALAMAN INI',
  'Every project has': 'Setiap proyek punya',
  'In progress': 'Sedang dikerjakan',
  'Completed': 'Selesai',
  'Construction': 'Konstruksi',
  'Design': 'Desain',
  'Handover': 'Serah terima',
  'Project progress': 'Progres proyek',
  'For the MEZU team': 'Untuk tim MEZU',
  'Thoughtful spaces. Crafted with purpose.': 'Ruang yang dipikirkan matang. Dibuat dengan tujuan.',
  'Instagram': 'Instagram',
  'Email': 'Email',

};

const LanguageContext = createContext<LanguageContextValue | null>(null);
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('id');
  useEffect(() => {
    const saved = window.localStorage.getItem('mezu-language');
    if (saved === 'en' || saved === 'id') setLanguageState(saved);
  }, []);
  const setLanguage = (next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem('mezu-language', next);
    document.documentElement.lang = next;
  };
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  const value = useMemo(() => ({ language, setLanguage, t: (text: string) => language === 'id' ? (translations[text] ?? text) : text }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
