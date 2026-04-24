import Link from 'next/link'
import { projects } from './data/projects'

const services = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 20h8M12 18v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 9l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 15h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Membangun Sistem Berbasis Web',
    description:
      'Dari aplikasi manajemen internal hingga platform publik, saya membangun sistem yang benar-benar fungsional, aman, dan mudah dikelola oleh tim non-teknis sekalipun.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M17 13v8M13 17h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Mendesain Pengalaman Pengguna (UI/UX)',
    description:
      'UI yang bersih dan UX yang intuitif bukan sekadar estetika. Ini tentang memastikan setiap pengguna bisa mencapai tujuannya tanpa kebingungan dan tanpa perlu panduan panjang.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 20.5c4.694 0 8.5-3.806 8.5-8.5S16.694 3.5 12 3.5 3.5 7.306 3.5 12s3.806 8.5 8.5 8.5z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3.5 12h17M12 3.5c-2 2.5-3 5-3 8.5s1 6 3 8.5M12 3.5c2 2.5 3 5 3 8.5s-1 6-3 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Distribusi Melalui Konten Digital',
    description:
      'Membantu bisnis dan organisasi membangun kehadiran digital yang kuat — mulai dari identitas merek, strategi konten, hingga manajemen media sosial yang konsisten.',
  },
]

const workProcess = [
  {
    step: '01',
    title: 'Problem',
    description:
      'Saya mulai dengan memahami masalah nyata yang dihadapi — bukan hanya apa yang diminta, tapi mengapa itu penting dan siapa yang paling terdampak.',
  },
  {
    step: '02',
    title: 'Solution',
    description:
      'Merancang solusi yang tepat guna: cukup fungsional untuk menyelesaikan masalah, cukup sederhana untuk digunakan dan dikelola oleh pengguna nyata di lapangan.',
  },
  {
    step: '03',
    title: 'Impact',
    description:
      'Keberhasilan diukur bukan dari seberapa canggih teknologinya, tapi dari dampak nyata yang dirasakan — efisiensi, kepercayaan, atau pertumbuhan yang terukur.',
  },
]

const categoryColor: Record<string, string> = {
  'Web System': 'bg-blue-50 text-blue-700',
  'Brand & Marketing': 'bg-amber-50 text-amber-700',
}

const accentBg: Record<string, string> = {
  blue: 'bg-blue-50',
  emerald: 'bg-emerald-50',
  amber: 'bg-amber-50',
}

const accentText: Record<string, string> = {
  blue: 'text-blue-600',
  emerald: 'text-emerald-600',
  amber: 'text-amber-600',
}

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured)

  return (
    <main>
      {/* Hero */}
      <section className="min-h-screen flex items-center bg-white pt-20">
        <div className="max-w-6xl mx-auto px-6 py-24 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-8 animate-fade-up">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
              Web Developer &amp; Digital Product Builder
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight mb-6 animate-fade-up-delay-1">
              Saya membangun sistem digital yang membantu organisasi dan bisnis menjadi lebih{' '}
              <span className="text-blue-600">transparan, efisien,</span> dan mudah digunakan.
            </h1>
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed mb-10 max-w-2xl animate-fade-up-delay-2">
              Web developer dengan keunggulan di desain dan komunikasi digital. Saya tidak hanya
              membangun sistem yang berjalan secara teknis — saya memastikan sistem itu dimengerti,
              digunakan, dan memberikan dampak nyata.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up-delay-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-blue-700 transition-colors duration-200 shadow-sm"
              >
                Lihat Project Saya
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-slate-100 text-slate-700 font-semibold px-7 py-3.5 rounded-xl hover:bg-slate-200 transition-colors duration-200"
              >
                Tentang Saya
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-24 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-3">Layanan</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Apa yang Saya Lakukan
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-8 border border-slate-100 hover:border-blue-100 hover:shadow-sm transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-3 leading-snug">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-3">Portfolio</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Project Terpilih
              </h2>
            </div>
            <Link
              href="/projects"
              className="hidden md:inline-flex items-center gap-2 text-blue-600 text-sm font-semibold hover:gap-3 transition-all duration-200"
            >
              Lihat Semua
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="group block">
                <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all duration-300 h-full flex flex-col">
                  <div className={`h-48 flex items-center justify-center ${accentBg[project.color]}`}>
                    <span className={`text-6xl font-black opacity-20 ${accentText[project.color]}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span
                      className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 w-fit ${
                        categoryColor[project.category] ?? 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {project.category}
                    </span>
                    <h3 className="font-bold text-slate-900 text-lg leading-snug mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 flex-1">
                      {project.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 md:hidden text-center">
            <Link href="/projects" className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold">
              Lihat Semua Project
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* How I Work */}
      <section className="bg-slate-900 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">Proses</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Cara Saya Bekerja
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 md:gap-8">
            {workProcess.map((item, i) => (
              <div key={item.step} className="relative">
                {i < workProcess.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-px bg-slate-700" />
                )}
                <div className="text-6xl font-black text-slate-700 mb-6 leading-none">{item.step}</div>
                <h3 className="font-bold text-white text-2xl mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-24 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">Kolaborasi</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Tertarik bekerja sama?
          </h2>
          <p className="text-slate-500 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
            Mari diskusikan bagaimana saya bisa membantu membangun solusi digital yang tepat untuk
            kebutuhan Anda.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors duration-200 text-base shadow-sm"
          >
            Mari Diskusi
          </Link>
        </div>
      </section>
    </main>
  )
}
