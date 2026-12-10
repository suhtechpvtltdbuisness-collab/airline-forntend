import { Link } from 'react-router-dom'
import { bills } from '../../data/home'
import BrandMark from '../bills/BrandMark'

// Glossy icon block per accent colour: gradient face plus a darker bottom edge.
const tiles: Record<string, string> = {
  'text-brand': 'from-[#2fc45a] to-[#00742a] shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_0.3125rem_0_#00521a,0_0.625rem_0.875rem_rgb(0_82_26/0.35)]',
  'text-amber-500': 'from-[#ffd54a] to-[#f08c00] shadow-[inset_0_1px_0_rgb(255_255_255/0.55),0_0.3125rem_0_#b86500,0_0.625rem_0.875rem_rgb(184_101_0/0.35)]',
}

export default function QuickBills() {
  return (
    <section className="pt-11.5 pb-14.5">
      <div className="flex items-center gap-4">
        {/* Brand rule: the B mnemonic is on the home page, is clickable and sits on white. */}
        <Link to="/recharge" aria-label="Bill Payment: see all categories" className="flex flex-col items-center gap-1 rounded-xl bg-white px-3 py-2">
          <BrandMark name="b-mnemonic" />
          <span className="text-xs font-semibold text-navy">Bill Payment</span>
        </Link>
        <h2 className="text-2xl font-bold text-white md:text-[1.75rem]">Recharge & pay bills in seconds</h2>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
        {bills.map(({ label, icon: Icon, color }) => (
          <Link key={label} to={`/recharge/${label.toLowerCase()}`} className="group tile-3d flex h-36 flex-col items-center justify-center">
            <span className={`grid size-16 place-items-center rounded-2xl bg-linear-to-br transition-transform duration-250 group-hover:-translate-y-1 group-hover:-rotate-6 motion-reduce:transition-none ${tiles[color] ?? tiles['text-brand']}`}>
              <Icon className="size-9 text-white drop-shadow-[0_0.125rem_0.0625rem_rgb(0_0_0/0.3)]" />
            </span>
            <span className="mt-3 text-sm font-semibold">{label}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
