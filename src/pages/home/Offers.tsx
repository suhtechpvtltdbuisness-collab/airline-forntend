import { Link } from 'react-router-dom'
import { offers } from '../../data/home'
import Section from './Section'

export default function Offers() {
  return (
    <Section title="A little more value for every journey" className="bg-soft pt-12 pb-12">
      <p className="mt-2 text-muted">Exclusive offers · Sample promotions for this prototype</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {offers.map(({ tag, title, code }) => (
          <Link to="/offers" key={code} className="flex h-54 flex-col rounded-2xl border border-line bg-white p-6">
            <p className="text-sm font-semibold text-brand">{tag}</p>
            <h3 className="mt-5 h-[5.25rem] text-xl/7 font-semibold text-navy">{title}</h3>
            <p className="text-sm font-bold text-navy">Code: {code}</p>
            <p className="mt-auto mr-4 self-end text-xs text-muted">T&Cs apply</p>
          </Link>
        ))}
      </div>
    </Section>
  )
}
