import Link from 'next/link'

const skills = [
  {
    category: 'Development',
    items: ['Next.js', 'React', 'Laravel', 'PHP', 'MySQL', 'PostgreSQL', 'Tailwind CSS', 'TypeScript'],
  },
  {
    category: 'Design',
    items: ['Figma', 'UI/UX Design', 'Design System', 'Wireframing', 'Prototyping'],
  },
  {
    category: 'Digital & Brand',
    items: ['Content Strategy', 'Social Media', 'Brand Identity', 'Canva', 'Meta Business Suite'],
  },
]

const experiences = [
  {
    period: '2023 — 2024',
    title: 'Pengembang Sistem Informasi Keuangan Masjid',
    context: 'Skripsi / Tugas Akhir',
    description:
      'Membangun sistem digital untuk pengelolaan dan pelaporan keuangan masjid, dengan fokus pada transparansi dan kemudahan penggunaan oleh pengurus yang tidak berlatar belakang teknologi.',
  },
  {
    period: '2023',
    title: 'Developer & Designer — BUMDes',
    context: 'Project Freelance',
    description:
      'Merancang dan membangun website serta sistem informasi untuk Badan Usaha Milik Desa, membantu digitalisasi operasional dan memperluas jangkauan produk desa ke pasar yang lebih luas.',
  },
  {
    period: '2022 — 2023',
    title: 'Brand Builder — Batik Sejawat',
    context: 'Project Brand & Media',
    description:
      'Membangun identitas merek dari nol dan mengelola strategi konten digital untuk usaha batik lokal, termasuk desain visual, panduan brand, dan manajemen media sosial.',
  },
  {
    period: '2021 — 2023',
    title: 'Divisi Media & Komunikasi',
    context: 'Organisasi Kemahasiswaan',
    description:
      'Mengelola komunikasi dan konten digital organisasi — produksi konten, desain grafis, dan strategi komunikasi kepada anggota dan publik. Pengalaman ini membentuk kemampuan menyampaikan pesan teknis secara sederhana.',
  },
]

const values = [
  {
    title: 'Fokus pada solusi, bukan fitur',
    desc: 'Saya selalu mulai dari masalah nyata, bukan dari teknologi yang ingin digunakan. Teknologi adalah alat, bukan tujuan.',
  },
  {
    title: 'Desain untuk manusia nyata',
    desc: 'Sistem terbaik adalah yang bisa digunakan oleh siapa saja — termasuk orang-orang yang tidak familiar dengan teknologi.',
  },
  {
    title: 'Komunikasi yang jelas dan terbuka',
    desc: 'Saya menjelaskan progres dan keputusan teknis dalam bahasa yang mudah dipahami oleh semua pihak yang terlibat.',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-white py-20 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">Tentang Saya</p>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
              Halo, saya Rifan Ardyansyah.
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed">
              Saya adalah web developer yang percaya bahwa teknologi paling berharga adalah yang bisa
              digunakan, dipahami, dan memberikan dampak nyata — bukan yang paling canggih.
            </p>
          </div>
        </div>
      </section>

      {/* Story + Skills */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Story */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-5">Latar Belakang</h2>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    Perjalanan saya dimulai dari rasa ingin tahu tentang bagaimana teknologi bisa
                    memecahkan masalah nyata yang dihadapi masyarakat sehari-hari. Saya tidak hanya
                    belajar coding — saya belajar memahami konteks, mendengarkan kebutuhan pengguna,
                    dan merancang solusi yang benar-benar berguna.
                  </p>
                  <p>
                    Melalui skripsi dan berbagai project, saya telah membangun sistem untuk masjid,
                    desa, dan usaha lokal — lingkungan yang membutuhkan solusi fungsional sekaligus
                    cukup sederhana untuk digunakan oleh orang-orang yang tidak berlatar belakang
                    teknologi.
                  </p>
                  <p>
                    Pengalaman saya di organisasi kemahasiswaan di bidang media dan komunikasi
                    mengajarkan cara menyampaikan pesan yang kompleks secara sederhana dan efektif.
                    Ini menjadi keunggulan saya sebagai developer — saya bisa berbicara dalam bahasa
                    bisnis sekaligus bahasa teknis.
                  </p>
                  <p>
                    Dengan Batik Sejawat, saya belajar bahwa membangun produk digital bukan hanya
                    soal website atau aplikasi, tetapi tentang membangun kepercayaan, identitas, dan
                    komunitas di sekitar sebuah merek.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-5">Cara Saya Bekerja</h2>
                <div className="space-y-5">
                  {values.map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-slate-900">{item.title}</p>
                        <p className="text-slate-500 text-sm mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-5">
              {skills.map((group) => (
                <div key={group.category} className="bg-white rounded-2xl p-6 border border-slate-100">
                  <h3 className="font-semibold text-slate-900 mb-4 text-sm uppercase tracking-wide">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1.5 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="bg-white py-20 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-12">Pengalaman &amp; Project</h2>
          <div className="relative pl-8 border-l-2 border-slate-100">
            <div className="space-y-10">
              {experiences.map((exp) => (
                <div key={exp.title} className="relative">
                  <div className="absolute -left-[2.35rem] top-1 w-3 h-3 bg-blue-600 rounded-full border-2 border-white" />
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">
                    {exp.period}
                  </p>
                  <h3 className="font-bold text-slate-900 text-lg leading-snug">{exp.title}</h3>
                  <p className="text-sm text-slate-400 mb-2">{exp.context}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 py-14 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Ingin tahu lebih lanjut?</h2>
            <p className="text-slate-500 mt-1 text-sm">Lihat portfolio project saya atau langsung hubungi saya.</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/projects"
              className="bg-white border border-slate-200 text-slate-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors duration-200 text-sm"
            >
              Lihat Project
            </Link>
            <Link
              href="/contact"
              className="bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors duration-200 text-sm"
            >
              Hubungi Saya
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
