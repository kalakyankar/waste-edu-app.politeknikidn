import { Leaf, Trash2, AlertTriangle } from 'lucide-react';

export interface WasteCategory {
  id: string;
  name: string;
  icon: any;
  color: string;
  description: string;
  examples: string[];
  management: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct: number;
}

export interface Tip {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export const wasteCategories: WasteCategory[] = [
  {
    id: 'organic',
    name: 'Sampah Organik',
    icon: Leaf,
    color: 'bg-green-500',
    description: 'Sampah yang dapat terurai secara alami dari tumbuhan dan hewan',
    examples: ['Sisa makanan', 'Daun kering', 'Kertas', 'Kayu', 'Kain alami'],
    management: [
      'Buat kompos di halaman rumah atau gunakan tempat kompos komunitas',
      'Gunakan sebagai mulsa untuk kebun',
      'Berikan sisa makanan yang sesuai untuk hewan',
      'Pisahkan dari jenis sampah lainnya',
      'Jaga agar tetap kering untuk mencegah bau'
    ]
  },
  {
    id: 'inorganic',
    name: 'Sampah Anorganik',
    icon: Trash2,
    color: 'bg-blue-500',
    description: 'Sampah yang tidak dapat terurai secara alami tetapi bisa didaur ulang',
    examples: ['Botol plastik', 'Kaca', 'Kaleng logam', 'Kardus', 'Karet'],
    management: [
      'Bersihkan dan sortir sampah yang dapat didaur ulang dengan benar',
      'Lepaskan label dan tutup botol jika memungkinkan',
      'Ratakan kotak kardus untuk menghemat ruang',
      'Bawa ke pusat daur ulang',
      'Pertimbangkan proyek upcycling'
    ]
  },
  {
    id: 'hazardous',
    name: 'Sampah B3 (Bahan Berbahaya & Beracun)',
    icon: AlertTriangle,
    color: 'bg-red-500',
    description: 'Sampah beracun yang memerlukan penanganan khusus',
    examples: ['Baterai', 'Elektronik', 'Cat', 'Bahan kimia', 'Limbah medis'],
    management: [
      'Jangan pernah campur dengan sampah biasa',
      'Simpan dalam wadah aslinya',
      'Bawa ke fasilitas pembuangan limbah B3 yang ditunjuk',
      'Ikuti peraturan pembuangan lokal',
      'Jauhkan dari jangkauan anak-anak dan hewan peliharaan'
    ]
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Jenis sampah apa yang bisa dijadikan kompos?',
    options: ['Botol plastik', 'Sisa makanan', 'Baterai', 'Toples kaca'],
    correct: 1
  },
  {
    id: 2,
    question: 'Apa yang dimaksud dengan prinsip "3R"?',
    options: ['Reuse, Recycle, Repair', 'Reduce, Reuse, Recycle', 'Remove, Reduce, Reuse', 'Recycle, Remove, Reduce'],
    correct: 1
  },
  {
    id: 3,
    question: 'Di mana seharusnya baterai dibuang?',
    options: ['Tempat sampah biasa', 'Tempat kompos', 'Fasilitas limbah B3', 'Tempat daur ulang biasa'],
    correct: 2
  },
  {
    id: 4,
    question: 'Material apa yang paling lama terurai?',
    options: ['Kertas', 'Sisa makanan', 'Plastik', 'Kapas'],
    correct: 2
  },
  {
    id: 5,
    question: 'Cara terbaik untuk mengurangi sampah adalah?',
    options: ['Membeli lebih banyak produk daur ulang', 'Menghindari membeli barang yang tidak perlu', 'Membakar semua sampah', 'Menggunakan lebih banyak kantong plastik'],
    correct: 1
  }
];

export const tips: Tip[] = [
  {
    id: 1,
    title: 'Terapkan Prinsip 3R',
    description: 'Kurangi konsumsi, gunakan kembali barang, dan daur ulang material dengan benar.',
    icon: '♻️'
  },
  {
    id: 2,
    title: 'Mulai Membuat Kompos',
    description: 'Ubah sampah organik Anda menjadi tanah yang kaya nutrisi untuk kebun.',
    icon: '🌱'
  },
  {
    id: 3,
    title: 'Gunakan Tas Belanja Sendiri',
    description: 'Bawa tas belanja sendiri untuk mengurangi sampah plastik.',
    icon: '🛍️'
  },
  {
    id: 4,
    title: 'Katakan Tidak pada Plastik Sekali Pakai',
    description: 'Hindari sedotan, peralatan makan sekali pakai, dan botol air plastik.',
    icon: '🚫'
  },
  {
    id: 5,
    title: 'Pemisahan yang Benar',
    description: 'Pisahkan sampah Anda ke dalam kategori organik, anorganik, dan B3.',
    icon: '🗑️'
  },
  {
    id: 6,
    title: 'Donasikan atau Jual Barang Bekas',
    description: 'Berikan kesempatan kedua pada barang lama alih-alih membuangnya.',
    icon: '🤝'
  }
];