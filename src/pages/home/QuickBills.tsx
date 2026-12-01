import { Link } from 'react-router-dom'
import { bills } from '../../data/home'

export default function QuickBills() {
  return (
    <section className="pt-11.5 pb-14.5">
      <h2 className="text-2xl font-bold text-white md:text-[1.75rem]">Recharge & pay bills in seconds</h2>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
        {bills.map(({ label, icon: Icon, color }) => (
          <Link key={label} to={`/recharge/${label.toLowerCase()}`} className="flex h-32 flex-col items-center card card-lift bg-white pt-5">
            <Icon className={`size-10 ${color}`} />
            <span className="mt-4 text-sm font-semibold">{label}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
