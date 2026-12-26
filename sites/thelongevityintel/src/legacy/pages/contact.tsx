'use client'
import { useState } from 'react'
import { AnimatedSection } from '@/components/AnimatedSection'
import { Mail, MessageSquare, Handshake, FlaskConical } from 'lucide-react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: 'general', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // No server-side form exists: open the visitor's own email app with the message filled in (the old form claimed a send that never happened).
    const body = `${form.message}

${form.name} <${form.email}>`
    window.location.href = `mailto:editorial@thelongevityintel.com?subject=${encodeURIComponent('Longevity Intel: ' + form.subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  const reasons = [
    { icon: Handshake, title: 'Brand Partnerships', desc: 'Interested in working with Longevity Intel? We work with brands that align with our editorial standards.', email: 'partnerships@thelongevityintel.com' },
    { icon: FlaskConical, title: 'Product Review Submissions', desc: 'Want your product considered? We research from published studies, labels and official pages, and we do not test products ourselves. Send us the studies and documents you want us to read; a submission does not buy a review or a grade.', email: 'reviews@thelongevityintel.com' },
    { icon: MessageSquare, title: 'Editorial & Press', desc: 'Media enquiries, expert commentary, or corrections to published content.', email: 'editorial@thelongevityintel.com' },
  ]

  return (
    <div className="mast-body pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <AnimatedSection>
            {submitted ? (
              <div className="bg-green/5 border border-green/20 rounded-2xl p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-green/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-green-bright" />
                </div>
                <h2 className="font-display text-2xl text-ink mb-2">Your email app should open</h2>
                <p className="text-muted text-sm">Send the drafted message from there. If nothing opened, write to <a className="underline underline-offset-2" href="mailto:editorial@thelongevityintel.com">editorial@thelongevityintel.com</a>.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="font-mono text-xs uppercase tracking-widest text-muted block mb-2">Name</label>
                  <input type="text" required value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm text-ink focus:outline-none focus:border-green/40 transition-colors" placeholder="Your name" />
                </div>
                <div>
                  <label className="font-mono text-xs uppercase tracking-widest text-muted block mb-2">Email</label>
                  <input type="email" required value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))}
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm text-ink focus:outline-none focus:border-green/40 transition-colors" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="font-mono text-xs uppercase tracking-widest text-muted block mb-2">Subject</label>
                  <select aria-label="Subject" value={form.subject} onChange={e => setForm(f => ({...f, subject: e.target.value}))}
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm text-ink focus:outline-none focus:border-green/40 transition-colors cursor-pointer">
                    <option value="general">General Question</option>
                    <option value="review">Product Review</option>
                    <option value="partnership">Partnership</option>
                    <option value="correction">Content Correction</option>
                    <option value="press">Press / Media</option>
                  </select>
                </div>
                <div>
                  <label className="font-mono text-xs uppercase tracking-widest text-muted block mb-2">Message</label>
                  <textarea required rows={5} value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))}
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm text-ink focus:outline-none focus:border-green/40 transition-colors resize-none" placeholder="How can we help?" />
                </div>
                <button type="submit" className="w-full py-3 bg-green text-white rounded-xl font-semibold text-sm hover:bg-green-bright transition-colors cursor-pointer">
                  Draft email to the editors
                </button>
              </form>
            )}
          </AnimatedSection>

          {/* Contact reasons */}
          <div className="space-y-4">
            {reasons.map(({ icon: Icon, title, desc, email }, i) => (
              <AnimatedSection key={title} delay={i * 0.1}>
                <div className="bg-surface border border-border rounded-2xl p-5">
                  <div className="flex items-start gap-4">
                    <div className="icon-tile">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-display text-lg text-ink mb-1">{title}</h2>
                      <p className="text-muted text-sm leading-relaxed mb-2">{desc}</p>
                      <a href={`mailto:${email}`} className="font-mono text-xs text-green-bright hover:text-green transition-colors">{email}</a>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
