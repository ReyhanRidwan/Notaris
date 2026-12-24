export const OFFICE_IDENTITY = {
  officeTitle: 'Kantor Notaris & PPAT',
  officialName: 'Francine Adityani, SH, MCL (Cantab), MKn',
  address:
    'Jl Ciputat Raya No 2C (Ruko Huk Buana), Pondok Pinang, Kebayoran Lama, Jakarta Selatan 12310',
  phoneDisplay: '08xx-xxxx-xxxx',
  email: 'contoh@domain.com',
  openingHours: 'Senin–Jumat, 09.00–17.00 (contoh)',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Jl+Ciputat+Raya+No+2C+Ruko+Huk+Buana+Pondok+Pinang+Kebayoran+Lama+Jakarta+Selatan+12310&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl+Ciputat+Raya+No+2C+Ruko+Huk+Buana+Pondok+Pinang+Kebayoran+Lama+Jakarta+Selatan+12310',
  interiorImagePath: '/src/assets/images/notary_office_interior_1798112920874.jpg',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Profil', href: '#profil' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Dokumen', href: '#dokumen' },
  { label: 'Kontak', href: '#kontak' },
];

export interface ServiceItem {
  title: string;
  description: string;
}

export const NOTARIS_SERVICES: ServiceItem[] = [
  {
    title: 'Pendirian PT, CV, Yayasan, dan Perkumpulan',
    description:
      'Pembuatan akta pendirian badan usaha maupun badan hukum beserta penyesuaian anggaran dasar sesuai ketentuan yang berlaku.',
  },
  {
    title: 'Akta Perjanjian',
    description:
      'Perumusan dan pengesahan berbagai perjanjian keperdataan, seperti perjanjian sewa-menyewa, kerja sama, dan perjanjian lainnya.',
  },
  {
    title: 'Legalisasi',
    description:
      'Pengesahan surat di bawah tangan dengan penandatanganan para pihak di hadapan Notaris dan pencatatan tanggal surat.',
  },
  {
    title: 'Waarmerking',
    description:
      'Pendaftaran dan pembukuan surat di bawah tangan yang telah ditandatangani sebelumnya ke dalam buku khusus Notaris.',
  },
];

export const PPAT_SERVICES: ServiceItem[] = [
  {
    title: 'Akta Jual Beli (AJB)',
    description:
      'Pembuatan akta autentik sebagai bukti peralihan hak atas tanah dan/atau bangunan akibat transaksi jual beli.',
  },
  {
    title: 'Akta Hibah',
    description:
      'Pembuatan akta peralihan hak atas tanah dan/atau bangunan yang diberikan tanpa imbalan semasa hidup pemberi hibah.',
  },
  {
    title: 'Akta Tukar-Menukar',
    description:
      'Pembuatan akta untuk peralihan hak atas tanah dan/atau bangunan yang saling dipertukarkan oleh para pihak.',
  },
  {
    title: 'Akta Pembagian Hak Bersama (APHB)',
    description:
      'Pembuatan akta yang membagi hak bersama atas tanah dan/atau bangunan menjadi hak milik perseorangan sesuai kesepakatan.',
  },
  {
    title: 'Akta Pemberian Hak Tanggungan (APHT)',
    description:
      'Pembuatan akta pembebanan hak tanggungan atas tanah sebagai jaminan pelunasan utang tertentu kepada kreditur.',
  },
];

export type DocumentCategory = 'Notaris' | 'PPAT';

export interface DocumentChecklist {
  id: string;
  category: DocumentCategory;
  title: string;
  items: string[];
}

export const DOCUMENT_CHECKLISTS: DocumentChecklist[] = [
  {
    id: 'pendirian-pt',
    category: 'Notaris',
    title: 'Pendirian Perseroan Terbatas (PT)',
    items: [
      'Kartu Tanda Penduduk (KTP) dan NPWP seluruh pendiri, direksi, serta komisaris.',
      'Kartu Keluarga (KK) penanggung jawab atau direktur utama.',
      'Usulan nama perseroan dan bidang usaha sesuai klasifikasi baku usaha.',
      'Data modal dasar, modal ditempatkan, dan komposisi kepemilikan saham.',
      'Alamat lengkap tempat kedudukan perseroan beserta dokumen domisili apabila diperlukan.',
    ],
  },
  {
    id: 'pendirian-cv',
    category: 'Notaris',
    title: 'Pendirian Persekutuan Komanditer (CV)',
    items: [
      'KTP dan NPWP sekutu aktif (pengurus) dan sekutu pasif (komanditer).',
      'Kartu Keluarga (KK) sekutu aktif.',
      'Rencana nama CV, bidang usaha, serta pembagian tugas dan modal.',
      'Alamat tempat kedudukan CV.',
    ],
  },
  {
    id: 'yayasan-perkumpulan',
    category: 'Notaris',
    title: 'Pendirian Yayasan & Perkumpulan',
    items: [
      'KTP dan NPWP pendiri, pembina, pengurus, dan pengawas.',
      'Rencana nama yayasan atau perkumpulan serta maksud dan tujuannya.',
      'Rincian kekayaan awal yang dipisahkan (untuk yayasan).',
      'Alamat lengkap tempat kedudukan lembaga.',
    ],
  },
  {
    id: 'akta-perjanjian',
    category: 'Notaris',
    title: 'Akta Perjanjian',
    items: [
      'KTP dan NPWP masing-masing pihak yang menandatangani perjanjian.',
      'Dokumen identitas badan hukum beserta persetujuan organ perusahaan, apabila pihak merupakan badan hukum.',
      'Bukti kepemilikan objek perjanjian atau dokumen pendukung lain sesuai substansi kesepakatan.',
      'Pokok-pokok kesepakatan yang telah disetujui para pihak.',
    ],
  },
  {
    id: 'legalisasi-waarmerking',
    category: 'Notaris',
    title: 'Legalisasi & Waarmerking',
    items: [
      'Dokumen atau surat di bawah tangan asli yang akan dilegalisasi atau dibukukan.',
      'KTP asli atau identitas resmi yang masih berlaku dari penanda tangan (untuk legalisasi, seluruh pihak wajib hadir dan menandatangani di hadapan Notaris).',
      'Dokumen pendukung kewenangan bertindak apabila mewakili pihak lain atau badan hukum.',
    ],
  },
  {
    id: 'ajb',
    category: 'PPAT',
    title: 'Akta Jual Beli (AJB)',
    items: [
      'Sertifikat hak atas tanah asli.',
      'SPPT dan bukti pembayaran PBB terbaru.',
      'KTP, KK, dan NPWP pihak penjual serta pembeli.',
      'Buku nikah dan surat persetujuan pasangan, apabila objek merupakan harta bersama.',
      'Bukti pelunasan pajak terkait (PPh dan BPHTB) sesuai ketentuan perpajakan yang berlaku.',
      'Data kesepakatan nilai transaksi dan bukti pembayaran apabila tersedia.',
    ],
  },
  {
    id: 'hibah-tukar-menukar',
    category: 'PPAT',
    title: 'Akta Hibah & Akta Tukar-Menukar',
    items: [
      'Sertifikat hak atas tanah asli dari objek yang dihibahkan atau dipertukarkan.',
      'SPPT dan bukti pembayaran PBB terbaru.',
      'KTP, KK, dan NPWP seluruh pihak terkait.',
      'Akta kelahiran atau dokumen hubungan keluarga (apabila relevan untuk hibah).',
      'Buku nikah dan persetujuan pasangan atau ahli waris sesuai ketentuan hukum.',
      'Dokumen perpajakan terkait peralihan hak atas tanah dan bangunan.',
    ],
  },
  {
    id: 'aphb',
    category: 'PPAT',
    title: 'Akta Pembagian Hak Bersama (APHB)',
    items: [
      'Sertifikat hak atas tanah asli.',
      'SPPT dan bukti pembayaran PBB terbaru.',
      'KTP, KK, dan NPWP seluruh pemegang hak bersama atau ahli waris.',
      'Surat keterangan waris atau dasar kepemilikan bersama lainnya.',
      'Surat pernyataan atau kesepakatan pembagian hak dari seluruh pihak terkait.',
    ],
  },
  {
    id: 'apht',
    category: 'PPAT',
    title: 'Akta Pemberian Hak Tanggungan (APHT)',
    items: [
      'Sertifikat hak atas tanah asli yang akan dijaminkan.',
      'Perjanjian kredit atau perjanjian pokok utang piutang.',
      'KTP, KK, NPWP pemberi hak tanggungan dan persetujuan pasangan bila diperlukan.',
      'Identitas dan surat kuasa atau kewenangan bertindak pihak kreditur.',
      'SPPT dan bukti pembayaran PBB terbaru.',
    ],
  },
];
