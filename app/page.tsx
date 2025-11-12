import GlassCard from '@/components/ui/GlassCard'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <section className="min-h-screen flex flex-col justify-center">
        <h1 className="text-6xl font-display font-bold mb-6 bg-gradient-to-r from-sage-400 to-cyan-neon bg-clip-text text-transparent">
          Body as Technology
        </h1>
        <p className="text-2xl text-sage-300 mb-12 max-w-3xl">
          A digital garden where therapeutic touch meets biohacking,
          and ancient wisdom interfaces with artificial intelligence.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <GlassCard>
            <h3 className="text-cyan-neon font-mono mb-2">MASSAGE</h3>
            <p className="text-sage-300">Deep tissue work that speaks to your fascia in frequencies your body remembers.</p>
          </GlassCard>

          <GlassCard>
            <h3 className="text-cyan-neon font-mono mb-2">BIOHACKING</h3>
            <p className="text-sage-300">Optimize your biological operating system with data-driven protocols.</p>
          </GlassCard>

          <GlassCard>
            <h3 className="text-cyan-neon font-mono mb-2">INTEGRATION</h3>
            <p className="text-sage-300">Where psychedelic insights meet somatic grounding.</p>
          </GlassCard>
        </div>

        <div className="mt-20 flex gap-6">
          <Link href="/services" className="px-8 py-4 bg-sage-800/50 hover:bg-sage-700/50 border border-sage-600 rounded-lg transition-all hover:border-cyan-neon/50">
            Explore Services
          </Link>
          <Link href="/blog" className="px-8 py-4 border border-cyan-neon/30 hover:border-cyan-neon rounded-lg transition-all hover:shadow-lg hover:shadow-cyan-neon/20">
            Read Transmissions
          </Link>
        </div>
      </section>
    </div>
  )
}
