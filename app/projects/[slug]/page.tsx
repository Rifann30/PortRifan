import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProjectBySlug, projects } from '../../data/projects'

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

const colorConfig = {
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    badge: 'bg-blue-100 text-blue-700',
    border: 'border-blue-200',
    accent: '#2563eb',
    checkBg: 'bg-blue-50',
  },
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    badge: 'bg-emerald-100 text-emerald-700',
    border: 'border-emerald-200',
    accent: '#059669',
    checkBg: 'bg-emerald-50',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    badge: 'bg-amber-100 text-amber-700',
    border: 'border-amber-200',
    accent: '#d97706',
    checkBg: 'bg-amber-50',
  },
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) notFound()

  const colors = colorConfig[project.color]

  return (
    <main className="min-h-screen pt-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-700 text-sm transition-colors duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M13 8H3M7 4L3 8l4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Kembali ke Semua Project
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className={`${colors.bg} py-20`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <span className={`inline-block text-xs font-bold px-3 py-1.5 rounded-full mb-5 ${colors.badge}`}>
              {project.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-5 leading-tight">
              {project.title}
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">{project.shortDescription}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Main */}
            <div className="lg:col-span-2 space-y-14">
              {/* Problem */}
              <div>
                <h2 className="flex items-center gap-3 text-xl font-bold text-slate-900 mb-4">
                  <span
                    className="w-1 h-6 rounded-full flex-shrink-0 inline-block"
                    style={{ background: colors.accent }}
                  />
                  Masalah yang Diselesaikan
                </h2>
                <p className="text-slate-600 leading-relaxed">{project.problem}</p>
              </div>

              {/* Solution */}
              <div>
                <h2 className="flex items-center gap-3 text-xl font-bold text-slate-900 mb-4">
                  <span
                    className="w-1 h-6 rounded-full flex-shrink-0 inline-block"
                    style={{ background: colors.accent }}
                  />
                  Solusi yang Dibangun
                </h2>
                <p className="text-slate-600 leading-relaxed">{project.solution}</p>
              </div>

              {/* Impact */}
              <div>
                <h2 className="flex items-center gap-3 text-xl font-bold text-slate-900 mb-5">
                  <span
                    className="w-1 h-6 rounded-full flex-shrink-0 inline-block"
                    style={{ background: colors.accent }}
                  />
                  Dampak &amp; Hasil
                </h2>
                <ul className="space-y-3">
                  {project.impact.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${colors.checkBg}`}
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                          <path
                            d="M2 5l2 2 4-4"
                            stroke={colors.accent}
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preview */}
              <div>
                <h2 className="flex items-center gap-3 text-xl font-bold text-slate-900 mb-5">
                  <span
                    className="w-1 h-6 rounded-full flex-shrink-0 inline-block"
                    style={{ background: colors.accent }}
                  />
                  Preview
                </h2>
                <div
                  className={`${colors.bg} rounded-2xl h-80 flex items-center justify-center border-2 border-dashed ${colors.border}`}
                >
                  <div className="text-center px-6">
                    <div className={`text-5xl font-black opacity-20 ${colors.text} mb-3`}>
                      {project.title.charAt(0)}
                    </div>
                    <p className="text-slate-400 text-sm">Screenshot &amp; preview akan segera ditambahkan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-semibold text-slate-900 mb-4 text-sm uppercase tracking-wide">
                  Peran Saya
                </h3>
                <div className="space-y-2.5">
                  {project.role.map((r) => (
                    <div key={r} className="flex items-center gap-2 text-slate-600 text-sm">
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: colors.accent }}
                      />
                      {r}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-semibold text-slate-900 mb-4 text-sm uppercase tracking-wide">
                  Teknologi
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-white text-slate-600 border border-slate-200 px-3 py-1.5 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-semibold text-slate-900 mb-4 text-sm uppercase tracking-wide">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className={`text-xs font-semibold px-3 py-1.5 rounded-full ${colors.badge}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white font-semibold px-5 py-3 rounded-xl hover:bg-blue-700 transition-colors duration-200 text-sm"
              >
                Diskusi Project Serupa
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer nav */}
      <section className="bg-slate-50 py-10 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <Link href="/projects" className="text-slate-500 hover:text-slate-700 text-sm transition-colors duration-200">
            ← Semua Project
          </Link>
          <Link href="/contact" className="text-blue-600 hover:text-blue-700 text-sm font-semibold transition-colors duration-200">
            Punya project? Mari diskusi →
          </Link>
        </div>
      </section>
    </main>
  )
}
