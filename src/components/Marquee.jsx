const ITEMS = [
  'SHOPIFY STORE BUILDS',
  'CUSTOM SHOPIFY APPS',
  'WHATSAPP ORDER AUTOMATION',
  'NODE.JS + REACT + MONGODB',
  'USD BILLING',
  'DIRECT ACCESS \u2014 NO AGENCY LAYERS',
]

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <div className="overflow-hidden border-y border-line bg-panel py-3">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="eyebrow mx-6 whitespace-nowrap text-xs text-paper/50">
            {item} <span className="text-amber">{'\u2022'}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
