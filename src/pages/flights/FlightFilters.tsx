import Card from '../../components/ui/Card'

const check = (label: string, checked = false) => (
  <label key={label} className="inline-flex items-center gap-1">
    <input type="checkbox" defaultChecked={checked} /> {label}
  </label>
)

export default function FlightFilters() {
  return (
    <Card title="Refine your search">
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-navy">
        <span>Price&nbsp; ₹3,000 — ₹15,000</span>
        {check('Non-stop', true)}
        {check('Connecting')}
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-navy">
        <span>Airlines:</span>
        {['IndiGo', 'Air India', 'Akasa Air'].map((name, index) => check(name, index === 0))}
      </div>
      <p className="mt-3 text-xs text-muted">Departure: Before 6am / 6am–12pm / 12pm–6pm / After 6pm</p>
      <p className="mt-4 text-xs text-muted">Arrival: Before 6am / 6am–12pm / 12pm–6pm / After 6pm</p>
    </Card>
  )
}
