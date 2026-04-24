import Link from 'next/link'

const footerLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/projects', label: 'Project' },
  { href: '/about', label: 'Tentang' },
  { href: '/contact', label: 'Kontak' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <Link href="/" className="font-bold text-white text-xl tracking-tight">
              Rifan<span className="text-blue-400">.</span>
            </Link>
            <p className="text-slate-400 text-sm mt-1">Digital Product Builder</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-400 text-sm hover:text-white transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="text-slate-600 text-xs">© 2024 Rifan Ardyansyah</p>
        </div>
      </div>
    </footer>
  )
}
