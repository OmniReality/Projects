import GlassCard from '@/components/ui/GlassCard'
import Link from 'next/link'

export const metadata = {
  title: 'About | Digital Garden',
  description: 'The story behind bridging therapeutic bodywork with biohacking and AI',
}

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-display font-bold text-sage-100 mb-12">
          About This Work
        </h1>

        <GlassCard className="mb-8">
          <h2 className="text-3xl font-display font-semibold text-cyan-neon mb-4">
            The Intersection
          </h2>
          <p className="text-sage-300 leading-relaxed mb-4">
            This work exists at the convergence of three seemingly disparate worlds:
            the ancient art of therapeutic touch, the data-driven optimization of biohacking,
            and the consciousness-expanding potential of emerging technologies.
          </p>
          <p className="text-sage-300 leading-relaxed">
            I believe the body is our first and most important technology. Before we augment
            ourselves with external tools, we must master the incredible biological system
            we&apos;ve inherited.
          </p>
        </GlassCard>

        <GlassCard className="mb-8">
          <h2 className="text-3xl font-display font-semibold text-cyan-neon mb-4">
            The Journey
          </h2>
          <p className="text-sage-300 leading-relaxed mb-4">
            My path began with traditional massage therapy - learning to read the body&apos;s
            signals through touch, breath, and presence. But I couldn&apos;t ignore the potential
            of integrating objective data with subjective experience.
          </p>
          <p className="text-sage-300 leading-relaxed mb-4">
            Biohacking provided the framework for optimization. HRV monitoring, biomarker
            analysis, supplement protocols - these tools revealed patterns invisible to
            touch alone.
          </p>
          <p className="text-sage-300 leading-relaxed">
            And AI? It&apos;s not about replacing human intuition, but augmenting it. Pattern
            recognition across thousands of sessions. Personalized protocol generation.
            The marriage of silicon and soma.
          </p>
        </GlassCard>

        <GlassCard className="mb-8">
          <h2 className="text-3xl font-display font-semibold text-cyan-neon mb-4">
            The Philosophy
          </h2>
          <div className="space-y-4">
            <div className="border-l-2 border-cyan-neon/30 pl-4">
              <h3 className="text-xl font-display text-sage-200 mb-2">
                Data Without Wisdom is Noise
              </h3>
              <p className="text-sage-400">
                All the HRV tracking in the world means nothing without the somatic
                intelligence to interpret it.
              </p>
            </div>

            <div className="border-l-2 border-cyan-neon/30 pl-4">
              <h3 className="text-xl font-display text-sage-200 mb-2">
                Intuition Without Data is Incomplete
              </h3>
              <p className="text-sage-400">
                Our subjective experience needs the grounding of objective measurement
                to reveal blind spots.
              </p>
            </div>

            <div className="border-l-2 border-cyan-neon/30 pl-4">
              <h3 className="text-xl font-display text-sage-200 mb-2">
                Technology Amplifies, Doesn&apos;t Replace
              </h3>
              <p className="text-sage-400">
                AI and biohacking tools are powerful amplifiers of human capability,
                not substitutes for human connection.
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="mb-8">
          <h2 className="text-3xl font-display font-semibold text-cyan-neon mb-4">
            The Lifestyle
          </h2>
          <p className="text-sage-300 leading-relaxed mb-4">
            I live the integration I teach. Digital nomad life, psytrance festivals,
            flow state cultivation, and constant experimentation with the edges of
            human performance.
          </p>
          <p className="text-sage-300 leading-relaxed">
            This work isn&apos;t separate from how I move through the world - it&apos;s the
            foundation of it.
          </p>
        </GlassCard>

        <GlassCard className="bg-gradient-to-br from-sage-900/30 to-cyan-neon/5">
          <h3 className="text-2xl font-display font-semibold text-sage-100 mb-4">
            Who This Resonates With
          </h3>
          <p className="text-sage-300 leading-relaxed mb-6">
            If you&apos;ve found this space, you&apos;re probably not looking for a conventional
            massage therapist. You&apos;re seeking something at the edges - where bodywork
            meets consciousness, where data meets intuition, where ancient wisdom
            interfaces with emerging technology.
          </p>
          <Link
            href="/connect"
            className="inline-block px-8 py-3 bg-gradient-to-r from-sage-600 to-cyan-neon/20
                     hover:from-sage-500 hover:to-cyan-neon/30
                     border border-cyan-neon/30 rounded-lg
                     text-sage-100 font-mono
                     transition-all duration-300 hover:shadow-lg hover:shadow-cyan-neon/20"
          >
            Let&apos;s Connect →
          </Link>
        </GlassCard>
      </div>
    </div>
  )
}
