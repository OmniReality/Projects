import { MDXComponents } from 'mdx/types'

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="text-4xl font-display font-bold text-sage-100 mb-6
                   border-b-2 border-cyan-neon/30 pb-2 relative
                   after:content-[''] after:absolute after:bottom-0 after:left-0
                   after:w-24 after:h-1 after:bg-gradient-to-r after:from-cyan-neon after:to-transparent">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-3xl font-display font-semibold text-sage-200 mt-12 mb-4
                   flex items-center gap-2 before:content-['//'] before:text-cyan-neon before:font-mono">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-2xl font-display font-medium text-sage-300 mt-8 mb-3">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-sage-300 leading-relaxed mb-6 text-lg">
      {children}
    </p>
  ),
  blockquote: ({ children }) => (
    <div className="my-8 p-6 bg-gradient-to-br from-cyan-neon/10 to-sage-900/30
                    border-l-4 border-cyan-neon rounded-r-xl backdrop-blur-sm">
      <div className="flex items-start gap-3">
        <span className="text-cyan-neon text-2xl font-mono">⟨⟩</span>
        <div className="text-sage-200 italic font-display">
          <span className="text-xs uppercase tracking-wider text-cyan-neon/70 font-mono block mb-2">
            Data Insight
          </span>
          {children}
        </div>
      </div>
    </div>
  ),
  ul: ({ children }) => (
    <ul className="space-y-2 mb-6 ml-4">
      {children}
    </ul>
  ),
  li: ({ children }) => (
    <li className="flex items-start gap-3 text-sage-300">
      <span className="text-cyan-neon mt-1.5 text-xs">▸</span>
      <span className="flex-1">{children}</span>
    </li>
  ),
  code: ({ children }) => (
    <code className="px-2 py-1 bg-sage-900/50 text-cyan-neon font-mono text-sm
                     rounded border border-sage-700/30">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="overflow-x-auto p-4 bg-black/40 rounded-xl border border-sage-700/30
                    my-6 font-mono text-sm text-sage-300">
      {children}
    </pre>
  ),
  a: ({ href, children }) => (
    <a href={href} className="text-cyan-neon hover:text-cyan-glow underline underline-offset-4
                              decoration-cyan-neon/30 hover:decoration-cyan-neon transition-colors">
      {children}
    </a>
  ),
}
