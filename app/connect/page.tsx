import ContactForm from '@/components/ui/ContactForm'
import GlassCard from '@/components/ui/GlassCard'

export const metadata = {
  title: 'Connect | Digital Garden',
  description: 'Begin a conversation about integrative bodywork and biohacking',
}

export default function ConnectPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-display font-bold text-sage-100 mb-4">
            Let&apos;s Connect
          </h1>
          <p className="text-xl text-sage-300 mb-4">
            Not selling, just vibing. See if we resonate.
          </p>
          <p className="text-sage-400 max-w-2xl mx-auto">
            This isn&apos;t a booking form or a sales funnel. It&apos;s the beginning of a
            conversation about whether this work speaks to what you&apos;re seeking.
          </p>
        </div>

        <ContactForm />

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <GlassCard>
            <h3 className="text-xl font-display font-semibold text-cyan-neon mb-3">
              Response Time
            </h3>
            <p className="text-sage-300">
              I typically respond within 24-48 hours. Quality over speed - I read
              every message with full attention.
            </p>
          </GlassCard>

          <GlassCard>
            <h3 className="text-xl font-display font-semibold text-cyan-neon mb-3">
              Availability
            </h3>
            <p className="text-sage-300">
              I work by inquiry only, not by calendar slots. This ensures every
              session has the space and intention it deserves.
            </p>
          </GlassCard>
        </div>

        <GlassCard className="mt-8 bg-gradient-to-br from-sage-900/30 to-cyan-neon/5">
          <h3 className="text-2xl font-display font-semibold text-sage-100 mb-4">
            What Happens Next?
          </h3>
          <div className="space-y-4 text-sage-300">
            <div className="flex items-start gap-3">
              <span className="text-cyan-neon font-mono">01</span>
              <p>
                <strong className="text-sage-200">Initial Conversation:</strong> We&apos;ll discuss
                what brought you here and what you&apos;re seeking.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-cyan-neon font-mono">02</span>
              <p>
                <strong className="text-sage-200">Resonance Check:</strong> Not everyone is
                a fit for this work, and that&apos;s okay. We&apos;ll explore if we&apos;re aligned.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-cyan-neon font-mono">03</span>
              <p>
                <strong className="text-sage-200">Protocol Design:</strong> If we move forward,
                we&apos;ll craft a personalized approach that bridges your goals with my methods.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
