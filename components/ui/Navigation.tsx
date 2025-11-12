'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()

  const links = [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Transmissions' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
    { href: '/connect', label: 'Connect' },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-sage-900/20 border-b border-glass-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-mono text-cyan-neon hover:text-cyan-glow transition-colors">
            &lt;/BioHacker&gt;
          </Link>

          <div className="flex gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-display transition-colors ${
                  pathname === link.href
                    ? 'text-cyan-neon'
                    : 'text-sage-300 hover:text-sage-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
