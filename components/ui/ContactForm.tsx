'use client'
import { useState } from 'react'
import GlassCard from './GlassCard'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    interest: '',
    email: '',
    message: ''
  })

  return (
    <GlassCard className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-display text-sage-100 mb-2">Let&apos;s Connect</h2>
      <p className="text-sage-300 mb-8">Not selling, just vibing. See if we resonate.</p>

      <form className="space-y-6">
        <div>
          <label className="block text-sage-200 mb-2 text-sm font-mono">Your Name</label>
          <input
            type="text"
            className="w-full px-4 py-3 bg-black/20 border border-sage-700/50 rounded-lg
                     focus:border-cyan-neon focus:outline-none focus:ring-2 focus:ring-cyan-neon/20
                     text-sage-100 placeholder-sage-600"
            placeholder="How should I address you?"
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>

        <div>
          <label className="block text-sage-200 mb-2 text-sm font-mono">What Draws You Here?</label>
          <select
            className="w-full px-4 py-3 bg-black/20 border border-sage-700/50 rounded-lg
                     focus:border-cyan-neon focus:outline-none focus:ring-2 focus:ring-cyan-neon/20
                     text-sage-100"
            onChange={(e) => setFormData({...formData, interest: e.target.value})}
          >
            <option value="">Select your primary interest...</option>
            <option value="massage">Therapeutic Bodywork</option>
            <option value="biohacking">Biohacking Consultation</option>
            <option value="integration">Mind-Body Integration</option>
            <option value="curious">Just Curious About Your Work</option>
          </select>
        </div>

        <div>
          <label className="block text-sage-200 mb-2 text-sm font-mono">Email</label>
          <input
            type="email"
            className="w-full px-4 py-3 bg-black/20 border border-sage-700/50 rounded-lg
                     focus:border-cyan-neon focus:outline-none focus:ring-2 focus:ring-cyan-neon/20
                     text-sage-100 placeholder-sage-600"
            placeholder="your@email.com"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div>
          <label className="block text-sage-200 mb-2 text-sm font-mono">Your Message (Optional)</label>
          <textarea
            rows={4}
            className="w-full px-4 py-3 bg-black/20 border border-sage-700/50 rounded-lg
                     focus:border-cyan-neon focus:outline-none focus:ring-2 focus:ring-cyan-neon/20
                     text-sage-100 placeholder-sage-600 resize-none"
            placeholder="Tell me about your journey, your goals, or just say hi..."
            onChange={(e) => setFormData({...formData, message: e.target.value})}
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-sage-600 to-cyan-neon/20
                   hover:from-sage-500 hover:to-cyan-neon/30
                   border border-cyan-neon/30 rounded-lg
                   text-sage-100 font-mono tracking-wider
                   transition-all duration-300 hover:shadow-lg hover:shadow-cyan-neon/20"
        >
          Send Transmission →
        </button>
      </form>
    </GlassCard>
  )
}
