import { useState } from 'react'

// Get a free access key at https://web3forms.com (takes ~30 seconds, no backend needed)
// then paste it below. Until you do, the form will show the fallback message.
const WEB3FORMS_KEY = '43eac9b0-de54-4835-b903-4e8dc7173e8f'
const CONTACT_EMAIL = 'hamzamukaty11@gmail.com'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    if (WEB3FORMS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setStatus('error')
      return
    }
    setStatus('sending')
    const form = e.target
    const data = new FormData(form)
    data.append('access_key', WEB3FORMS_KEY)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const json = await res.json()
      if (json.success) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-2xl px-6 py-24">
      <p className="eyebrow text-xs text-teal">Get in touch</p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
        Let's build something.
      </h2>
      <p className="mt-4 text-sm text-paper/60">
        Tell me what you're working on. Serious inquiries only — I'll reply within 24 hours.
      </p>

      {status === 'sent' ? (
        <div className="mt-10 rounded-2xl border border-teal/40 bg-teal/10 p-6 text-sm text-teal">
          Got it — thanks! I'll get back to you within 24 hours.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <input
              required
              name="name"
              placeholder="Your name"
              className="rounded-xl border border-line bg-panel px-4 py-3 text-sm outline-none focus:border-teal"
            />
            <input
              required
              type="email"
              name="email"
              placeholder="Email address"
              className="rounded-xl border border-line bg-panel px-4 py-3 text-sm outline-none focus:border-teal"
            />
          </div>
          <select
            name="project_type"
            defaultValue="Store Build"
            className="w-full rounded-xl border border-line bg-panel px-4 py-3 text-sm outline-none focus:border-teal"
          >
            <option>Store Build</option>
            <option>App & Automation</option>
            <option>Full System</option>
            <option>Not sure yet</option>
          </select>
          <textarea
            required
            name="message"
            rows={4}
            placeholder="What are you trying to build?"
            className="w-full rounded-xl border border-line bg-panel px-4 py-3 text-sm outline-none focus:border-teal"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-full bg-amber px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-105 disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending\u2026' : 'Send Message'}
          </button>

          {status === 'error' && (
            <p className="text-xs text-paper/50">
              Form isn't wired up yet — email me directly at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal underline">
                {CONTACT_EMAIL}
              </a>{' '}
              and I'll reply within 24 hours.
            </p>
          )}
        </form>
      )}
    </section>
  )
}
