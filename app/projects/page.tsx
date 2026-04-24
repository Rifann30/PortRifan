import Link from 'next/link'
import { projects } from '../data/projects'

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

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-white py-16 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">Portfolio</p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Project Saya
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl leading-relaxed">
            Setiap project adalah cerita tentang masalah nyata, solusi yang dipikirkan matang, dan
            dampak yang bisa dirasakan.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="group block">
                <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  <div className={`h-52 flex items-center justify-center ${accentBg[project.color]}`}>
                    <span className={`text-7xl font-black opacity-20 ${accentText[project.color]}`}>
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
                    <h2 className="font-bold text-slate-900 text-xl leading-snug mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      {project.title}
                    </h2>
                    <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">
                      {project.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-xs text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="text-xs text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-full">
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-blue-600 text-sm font-semibold">Lihat Detail</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="text-blue-600 group-hover:translate-x-1 transition-transform duration-200"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-16 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Punya project serupa?</h2>
          <p className="text-slate-500 mb-6 max-w-md mx-auto">
            Saya terbuka untuk kolaborasi baru. Mari diskusikan bagaimana saya bisa membantu.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors duration-200"
          >
            Hubungi Saya
          </Link>
        </div>
      </section>
    </main>
  )
}
