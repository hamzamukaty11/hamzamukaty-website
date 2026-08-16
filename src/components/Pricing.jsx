// NOTE: prices below are placeholders — edit these to match what you actually want to charge
// before you publish. They are not pulled from anywhere real.
const TIERS = [
  {
    name: 'Store Build',
    price: '$600',
    period: 'one-time',
    desc: 'For brands that need a live, working Shopify store — fast.',
    points: ['Custom theme design & build', 'Payment gateway & checkout setup', 'Product catalog setup', '2 weeks post-launch support'],
    cta: 'Start a Build',
    featured: false,
  },
  {
    name: 'App & Automation',
    price: '$900',
    period: 'per project',
    desc: 'For stores that need a custom app or notification system built.',
    points: ['Custom Shopify app development', 'WhatsApp / order automation setup', 'API & third-party integrations', 'Deployment on Railway / Vercel'],
    cta: 'Scope My App',
    featured: true,
  },
  {
    name: 'Full System',
    price: 'Custom quote',
    period: '',
    desc: 'Store, app, and backend — built and maintained end-to-end.',
    points: ['Everything in Store + App tiers', 'Ongoing backend & maintenance', 'Priority turnaround', 'Direct monthly check-ins'],
    cta: 'Get a Quote',
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
      <p className="eyebrow text-xs text-teal">Investment</p>
      <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
        Straightforward USD pricing.
      </h2>
      <p className="mt-4 max-w-lg text-sm text-paper/60">
        No hidden fees, no agency markup. Every quote is confirmed in writing before work begins.
      </p>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {TIERS.map((t) => (
          <div
            key={t.name}
            className={`relative rounded-2xl border p-7 ${
              t.featured ? 'border-amber bg-panel' : 'border-line bg-panel/50'
            }`}
          >
            {t.featured && (
              <span className="eyebrow absolute -top-3 left-7 rounded-full bg-amber px-3 py-1 text-[10px] text-ink">
                Most Requested
              </span>
            )}
            <h3 className="font-display text-lg font-semibold">{t.name}</h3>
            <p className="mt-3 font-display text-3xl font-semibold">
              {t.price}
              {t.period && <span className="ml-1 text-sm font-normal text-paper/50">{t.period}</span>}
            </p>
            <p className="mt-3 text-sm text-paper/60">{t.desc}</p>
            <ul className="mt-6 space-y-2">
              {t.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-paper/75">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal" />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`mt-7 block rounded-full px-5 py-2.5 text-center text-sm font-semibold transition-transform hover:scale-105 ${
                t.featured ? 'bg-amber text-ink' : 'border border-line text-paper/85'
              }`}
            >
              {t.cta}
            </a>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-paper/40">
        Every engagement starts with a free 20-minute call to confirm scope — no pressure.
      </p>
    </section>
  )
}
