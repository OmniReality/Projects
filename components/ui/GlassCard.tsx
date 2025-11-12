interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export default function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <div className={`
      backdrop-blur-md bg-glass border border-glass-border rounded-2xl p-6
      ${hover ? 'hover:bg-white/10 hover:border-cyan-neon/30 transition-all duration-300' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}
