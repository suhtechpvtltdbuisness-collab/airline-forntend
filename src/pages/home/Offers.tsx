import { Bus, Check, Copy, Plane, ReceiptText, Smartphone } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { useOffers } from '../../lib/content'
import { reset, track } from '../../utils/tilt'
import Section from './Section'

// Icon and [light, dark] accent for each service.
const styles = {
  FLIGHT: { icon: Plane, from: '#2f8cff', to: '#0a4bb5' },
  BUS: { icon: Bus, from: '#8b6cff', to: '#4a22c4' },
  RECHARGE: { icon: Smartphone, from: '#1fb85a', to: '#00662a' },
  BILL: { icon: ReceiptText, from: '#ff8a3d', to: '#c2410c' },
}

export default function Offers() {
  const [copied, setCopied] = useState('')
  const offers = useOffers()
  const copy = (code: string) =>
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(code)
      setTimeout(() => setCopied((current) => (current === code ? '' : current)), 1800)
    }, () => {})

  return (
    <Section title="A little more value for every journey" className="bg-soft pt-12 pb-14">
      <p className="mt-2 text-muted">Exclusive offers on travel and everyday payments</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {offers.map(({ tag, title, code, service }) => {
          const { icon: Icon, from, to } = styles[service] ?? styles.FLIGHT
          return (
            <div key={code} onPointerMove={track} onPointerLeave={reset} className="tilt hover:z-10" style={{ '--from': from, '--to': to } as CSSProperties}>
              <article className="tilt-body coupon relative flex h-full flex-col">
                {/* The ticket shape lives on its own layer, because masking the card would flatten the 3D. */}
                <div className="coupon-paper absolute inset-0 flex flex-col overflow-hidden rounded-[inherit] bg-white">
                  <div className="coupon-head relative h-32 shrink-0">
                    <Icon className="coupon-mark absolute -right-4 -bottom-4 size-28 text-white/20" />
                  </div>
                  <div className="tilt-glare absolute inset-0" />
                </div>

                <div className="relative h-32 p-5 text-white">
                  <p className="flex items-center gap-2 text-xs font-semibold">
                    <span className="grid size-8 place-items-center rounded-lg bg-white/20"><Icon className="size-4" /></span>
                    {tag}
                  </p>
                  <h3 className="coupon-title mt-3 text-lg/6 font-bold">
                    <Link to="/offers" className="after:absolute after:inset-0">{title}</Link>
                  </h3>
                </div>
                <div className="relative mx-5 border-t-2 border-dashed border-line" />
                <div className="relative z-10 px-5 pt-5 pb-4">
                  <button type="button" onClick={() => copy(code)} aria-label={`Copy code ${code}`}
                    className="coupon-code flex w-full items-center justify-between rounded-xl border-2 border-dashed px-4 py-2.5 text-sm font-bold">
                    <span className="tracking-widest">{code}</span>
                    <span aria-live="polite" className="flex items-center gap-1 text-xs">
                      {copied === code ? <><Check className="size-4" /> Copied!</> : <><Copy className="size-4" /> Copy</>}
                    </span>
                  </button>
                  <p className="mt-3 text-right text-xs text-muted">T&Cs apply</p>
                </div>
              </article>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
