export interface Project {
  slug: string
  title: string
  shortDescription: string
  category: string
  tags: string[]
  problem: string
  solution: string
  role: string[]
  tech: string[]
  impact: string[]
  featured: boolean
  color: 'blue' | 'emerald' | 'amber'
}

export const projects: Project[] = [
  {
    slug: 'kencleng-masjid',
    title: 'Sistem Informasi Keuangan Kencleng Masjid',
    shortDescription:
      'Sistem digital untuk mengelola dan melaporkan keuangan masjid secara transparan dan mudah diakses oleh pengurus dan jamaah.',
    category: 'Web System',
    tags: ['Web App', 'Keuangan', 'Transparansi'],
    problem:
      'Banyak masjid masih mengelola keuangan secara manual menggunakan buku catatan atau spreadsheet yang tidak terintegrasi. Hal ini menyulitkan pengurus untuk membuat laporan yang akurat, dan jamaah tidak memiliki akses untuk melihat penggunaan dana secara transparan. Kepercayaan bisa terkikis hanya karena ketiadaan sistem yang terbuka.',
    solution:
      'Membangun sistem informasi berbasis web yang memungkinkan pengurus masjid mencatat pemasukan dan pengeluaran, menghasilkan laporan otomatis, dan menampilkan rekap keuangan yang bisa diakses oleh jamaah. Sistem dirancang dengan antarmuka yang sederhana agar bisa digunakan oleh pengurus yang tidak terlalu familiar dengan teknologi — karena solusi terbaik adalah yang benar-benar digunakan.',
    role: ['Full-stack Developer', 'UI Designer', 'Database Architect'],
    tech: ['Laravel', 'MySQL', 'Bootstrap', 'PHP'],
    impact: [
      'Proses pelaporan keuangan yang sebelumnya memakan waktu berhari-hari kini bisa dilakukan dalam hitungan menit',
      'Pengurus dapat mengakses laporan kapan saja dan di mana saja melalui browser',
      'Meningkatkan kepercayaan jamaah melalui transparansi keuangan yang terbuka',
      'Mengurangi risiko kesalahan pencatatan manual secara signifikan',
    ],
    featured: true,
    color: 'blue',
  },
  {
    slug: 'bumdes',
    title: 'Sistem Informasi & Website BUMDes',
    shortDescription:
      'Platform digital untuk Badan Usaha Milik Desa yang membantu pengelolaan informasi usaha dan memperluas jangkauan produk desa.',
    category: 'Web System',
    tags: ['Web App', 'Desa', 'UMKM'],
    problem:
      'BUMDes di banyak desa belum memiliki kehadiran digital yang memadai. Informasi tentang produk dan layanan sulit diakses oleh masyarakat luar desa, dan pengelolaan usaha masih dilakukan secara tradisional tanpa sistem yang terintegrasi. Akibatnya, potensi ekonomi desa tidak termanfaatkan secara maksimal.',
    solution:
      'Membangun website profil sekaligus sistem manajemen sederhana untuk BUMDes yang menampilkan produk dan layanan, informasi usaha, dan kontak. Dilengkapi dengan panel admin yang memudahkan pengelola memperbarui konten tanpa perlu keahlian teknis — cukup seperti mengisi formulir online.',
    role: ['Full-stack Developer', 'UI/UX Designer', 'Content Strategist'],
    tech: ['Next.js', 'Tailwind CSS', 'PostgreSQL', 'Prisma'],
    impact: [
      'BUMDes memiliki identitas digital yang profesional dan bisa diakses siapa saja',
      'Produk desa lebih mudah ditemukan oleh pembeli dari luar wilayah',
      'Pengelolaan informasi produk menjadi lebih efisien dan tidak bergantung pada satu orang',
      'Membuka potensi pendapatan baru melalui jangkauan digital yang lebih luas',
    ],
    featured: true,
    color: 'emerald',
  },
  {
    slug: 'batik-sejawat',
    title: 'Batik Sejawat — Brand & Digital Presence',
    shortDescription:
      'Membangun brand identity dan strategi konten digital untuk usaha batik lokal agar dapat bersaing dan menjangkau pasar yang lebih luas.',
    category: 'Brand & Marketing',
    tags: ['Branding', 'Social Media', 'Konten Digital'],
    problem:
      'Usaha batik lokal memiliki produk berkualitas tinggi dengan nilai budaya yang kuat, namun tidak dikenal secara luas karena tidak memiliki identitas merek yang kuat dan strategi pemasaran digital yang efektif. Tanpa kehadiran digital, produk yang bagus pun bisa tenggelam di pasar yang ramai.',
    solution:
      'Merancang brand identity lengkap mulai dari nama, logo, panduan warna, hingga tone of voice. Mengembangkan strategi konten untuk media sosial yang menceritakan nilai produk dan budaya batik secara autentik. Membuat konten visual yang konsisten dan menarik untuk membangun kepercayaan dan kesadaran merek secara berkelanjutan.',
    role: ['Brand Strategist', 'Content Creator', 'Social Media Manager'],
    tech: ['Figma', 'Canva', 'Instagram', 'Meta Business Suite'],
    impact: [
      'Brand identity yang konsisten dan profesional terbentuk dari nol dalam waktu singkat',
      'Peningkatan engagement di media sosial secara signifikan dalam 3 bulan pertama',
      'Produk mulai dikenal dan diminati oleh konsumen di luar wilayah asal',
      'Membantu pengrajin batik lokal bersaing dengan kepercayaan diri di pasar yang lebih luas',
    ],
    featured: true,
    color: 'amber',
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
