import PhoneDemo from './PhoneDemo.jsx'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid-fade pb-20 pt-36 md:pt-44">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2 md:items-center">
        <div>
          <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-teal ping-dot" />
            Building for Shopify brands
          </p>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            I build the systems
            <br />
            behind the sale.
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-paper/70 md:text-lg">
            Custom Shopify stores, apps, and order automation — built by a developer,
            not resold by an agency. USD billing, direct access, no account managers.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-amber px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-105"
            >
              Start a Project
            </a>
            <a
              href="#work"
              className="rounded-full border border-line px-6 py-3 text-sm font-medium text-paper/80 transition-colors hover:border-teal hover:text-teal"
            >
              See the work
            </a>
          </div>

          <p className="mt-8 eyebrow text-xs text-paper/40">
            Usually replies within 24 hours
          </p>
        </div>

        <PhoneDemo />
      </div>
    </section>
  )
}
