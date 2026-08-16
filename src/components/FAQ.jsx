import { useState } from 'react'

const QA = [
  {
    q: 'Will I be working directly with you?',
    a: 'Yes. No account managers, no hand-offs. The person you talk to is the person building and shipping your project.',
  },
  {
    q: 'How does billing work if you\u2019re not based where I am?',
    a: 'Everything is quoted and invoiced in USD. Payment runs through PayPal, Wise, or bank transfer \u2014 confirmed on our first call and documented before work starts.',
  },
  {
    q: 'I only need one feature, not a full store rebuild \u2014 is that okay?',
    a: 'Yes. A lot of my work is scoped exactly like that \u2014 one automation, one integration, one app feature. We\u2019ll size the project to what you actually need.',
  },
  {
    q: 'How soon can we start?',
    a: 'Most projects kick off within a week of our first call, once scope is confirmed in writing.',
  },
  {
    q: 'Do you only build for Shopify?',
    a: 'Shopify is the core \u2014 stores, apps, and automations. If your project needs a broader full-stack build (Node.js, React, MongoDB), that\u2019s also squarely in scope.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <p className="eyebrow text-xs text-teal">Questions</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Common questions
        </h2>

        <div className="mt-10 divide-y divide-line">
          {QA.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-medium">{item.q}</span>
                  <span className={`ml-4 shrink-0 text-xl text-amber transition-transform ${isOpen ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm leading-relaxed text-paper/65">{item.a}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
