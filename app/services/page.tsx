import GlassCard from '@/components/ui/GlassCard'
import Link from 'next/link'

export const metadata = {
  title: 'Services | Digital Garden',
  description: 'Integrative bodywork and biohacking consultations that bridge ancient wisdom with modern technology',
}

export default function ServicesPage() {
  const services = [
    {
      title: 'Therapeutic Massage',
      description: 'Deep tissue work that listens to your body\'s frequency',
      details: [
        'Myofascial release techniques',
        'Neural integration sequences',
        'Customized pressure mapping',
        'Breathwork synchronization',
      ],
      duration: '60-90 minutes',
      investment: '$150-$250',
    },
    {
      title: 'Biohacking Consultation',
      description: 'Data-driven optimization protocols for your biological operating system',
      details: [
        'Personalized supplement stack design',
        'Recovery protocol optimization',
        'Sleep architecture improvement',
        'HRV and biomarker analysis',
      ],
      duration: '90 minutes',
      investment: '$200',
    },
    {
      title: 'Integration Sessions',
      description: 'Where bodywork meets consciousness expansion',
      details: [
        'Combined somatic + biohacking approach',
        'Psychedelic integration support',
        'Movement pattern analysis',
        'AI-augmented treatment planning',
      ],
      duration: '120 minutes',
      investment: '$300',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-display font-bold text-sage-100 mb-4">
          Services
        </h1>
        <p className="text-xl text-sage-300 mb-4 max-w-3xl">
          I don&apos;t sell wellness. I cultivate resonance.
        </p>
        <p className="text-lg text-sage-400 mb-12 max-w-3xl">
          These offerings are for those seeking something beyond conventional massage -
          a synthesis of body, technology, and consciousness.
        </p>

        <div className="grid md:grid-cols-1 gap-8 mb-16">
          {services.map((service) => (
            <GlassCard key={service.title}>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex-1">
                  <h2 className="text-3xl font-display font-semibold text-cyan-neon mb-3">
                    {service.title}
                  </h2>
                  <p className="text-lg text-sage-300 mb-6">{service.description}</p>

                  <ul className="space-y-2 mb-6">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3 text-sage-300">
                        <span className="text-cyan-neon mt-1.5 text-xs">▸</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:text-right">
                  <div className="inline-block bg-sage-900/50 border border-sage-700/30 rounded-lg px-6 py-4">
                    <div className="text-sage-400 text-sm font-mono mb-1">Duration</div>
                    <div className="text-sage-200 font-display mb-4">{service.duration}</div>
                    <div className="text-sage-400 text-sm font-mono mb-1">Investment</div>
                    <div className="text-cyan-neon text-xl font-display">{service.investment}</div>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="bg-gradient-to-br from-sage-900/30 to-cyan-neon/5">
          <h3 className="text-2xl font-display font-semibold text-sage-100 mb-4">
            Philosophy
          </h3>
          <p className="text-sage-300 leading-relaxed mb-6">
            The body is the first technology we must master. Everything else - the supplements,
            the data, the optimization - is secondary to developing this fundamental relationship.
          </p>
          <p className="text-sage-300 leading-relaxed mb-6">
            My approach isn&apos;t about fixing what&apos;s broken. It&apos;s about amplifying what&apos;s already
            working, using both ancient somatic wisdom and cutting-edge biometric insights.
          </p>
          <Link
            href="/connect"
            className="inline-block px-8 py-3 bg-gradient-to-r from-sage-600 to-cyan-neon/20
                     hover:from-sage-500 hover:to-cyan-neon/30
                     border border-cyan-neon/30 rounded-lg
                     text-sage-100 font-mono
                     transition-all duration-300 hover:shadow-lg hover:shadow-cyan-neon/20"
          >
            Explore Resonance →
          </Link>
        </GlassCard>
      </div>
    </div>
  )
}
