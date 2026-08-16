export default function CaseStudy() {
  return (
    <section id="work" className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="eyebrow text-xs text-teal">Featured build</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Book Vogue — from bookstore to e-commerce operation
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/65">
          I run Book Vogue and Booksdeals.pk as two live storefronts — not case-study
          screenshots, but stores I build for, market, and operate myself. That means
          every system I sell you, I use daily on my own business first.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-panel p-6">
            <p className="font-display text-2xl font-semibold text-amber">2</p>
            <p className="mt-1 text-sm text-paper/60">Active Shopify storefronts run end-to-end</p>
          </div>
          <div className="rounded-2xl border border-line bg-panel p-6">
            <p className="font-display text-2xl font-semibold text-amber">2019</p>
            <p className="mt-1 text-sm text-paper/60">Booksdeals.pk founded — still live today</p>
          </div>
          <div className="rounded-2xl border border-line bg-panel p-6">
            <p className="font-display text-2xl font-semibold text-amber">20K–50K</p>
            <p className="mt-1 text-sm text-paper/60">PKR/day — paid social budget scaled as performance held up</p>
          </div>
        </div>
      </div>
    </section>
  )
}
