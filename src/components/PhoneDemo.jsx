import { useEffect, useState } from 'react'

const STAGES = [
  { label: 'Order placed', msg: 'Hey Sara! Your order #1042 is confirmed. We\u2019ll notify you the moment it ships. \u2705' },
  { label: 'Order shipped', msg: 'Good news \u2014 order #1042 has shipped and is on its way. Track it here: bookvogue.store/track \ud83d\udce6' },
  { label: 'Order delivered', msg: 'Delivered! Thanks for shopping with us, Sara. Enjoy your books \ud83d\udcda' },
]

export default function PhoneDemo() {
  const [stage, setStage] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setStage((s) => (s + 1) % STAGES.length)
    }, 3200)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative mx-auto w-full max-w-xs">
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-teal/10 blur-2xl" />
      <div className="rounded-[2.5rem] border border-line bg-panel p-3 shadow-2xl shadow-black/40">
        <div className="rounded-[2rem] bg-panel2 p-4">
          <div className="mb-4 flex items-center gap-2 eyebrow text-[10px] text-paper/50">
            <span className="h-2 w-2 rounded-full bg-teal" />
            order-notify — live
          </div>

          <div className="min-h-[104px] rounded-2xl bg-ink/60 p-4">
            <p key={stage} className="bubble-in text-sm leading-relaxed text-paper/90">
              {STAGES[stage].msg}
            </p>
          </div>

          <div className="mt-4 flex gap-2">
            {STAGES.map((s, i) => (
              <div
                key={s.label}
                className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                  i === stage ? 'bg-amber' : 'bg-line'
                }`}
              />
            ))}
          </div>
          <p className="mt-3 text-center eyebrow text-[10px] text-paper/40">
            {STAGES[stage].label}
          </p>
        </div>
      </div>
    </div>
  )
}
