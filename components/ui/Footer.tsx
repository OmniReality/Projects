import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-10 mt-32 border-t border-glass-border bg-sage-900/20 backdrop-blur-md">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-cyan-neon font-mono mb-4">&lt;/BioHacker&gt;</h3>
            <p className="text-sage-400 text-sm">
              Where therapeutic touch meets biohacking, and ancient wisdom interfaces with artificial intelligence.
            </p>
          </div>

          <div>
            <h4 className="text-sage-200 font-display mb-4">Navigate</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog" className="text-sage-400 hover:text-cyan-neon transition-colors">
                  Transmissions
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sage-400 hover:text-cyan-neon transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sage-400 hover:text-cyan-neon transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/connect" className="text-sage-400 hover:text-cyan-neon transition-colors">
                  Connect
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sage-200 font-display mb-4">Keywords</h4>
            <div className="flex flex-wrap gap-2 text-xs">
              {['#Massage', '#Biohacking', '#AI', '#Wellness', '#Psytrance', '#FlowStates'].map((tag) => (
                <span key={tag} className="text-sage-500 hover:text-cyan-neon transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-sage-800">
          <p className="text-sage-500 text-sm text-center font-mono">
            {currentYear} // Built with intention, not automation
          </p>
        </div>
      </div>
    </footer>
  )
}
