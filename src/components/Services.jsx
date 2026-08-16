const SERVICES = [
  {
    tag: '[STORE]',
    title: 'Shopify Store Builds',
    desc: 'From a blank domain to a live, conversion-ready storefront.',
    points: ['Custom theme design & build', 'Payment gateway & checkout setup', 'Product catalog & collection structure'],
  },
  {
    tag: '[APP]',
    title: 'Custom Shopify Apps',
    desc: 'Built when off-the-shelf apps don\u2019t fit how your store actually runs.',
    points: ['WhatsApp / order notification systems', 'Admin dashboards & internal tools', 'Third-party & Meta API integrations'],
  },
  {
    tag: '[SYSTEM]',
    title: 'Automation & Backend',
    desc: 'The plumbing that keeps orders, messages, and data moving on their own.',
    points: ['Node.js + MongoDB backend builds', 'Webhook & workflow automation', 'Railway / Vercel deployment & hosting'],
  },
]

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <p className="eyebrow text-xs text-teal">What I build</p>
      <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
        Not a marketing bundle. A working system.
      </h2>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {SERVICES.map((s) => (
          <div
            key={s.title}
            className="rounded-2xl border border-line bg-panel/60 p-7 transition-colors hover:border-teal/50"
          >
            <span className="eyebrow text-xs text-amber">{s.tag}</span>
            <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-paper/60">{s.desc}</p>
            <ul className="mt-5 space-y-2">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-paper/75">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
