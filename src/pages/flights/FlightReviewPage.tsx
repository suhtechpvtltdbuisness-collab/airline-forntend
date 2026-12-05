import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { useBooking } from '../../context/BookingContext'
import { inr } from '../../utils/format'
import FlightCard from './FlightCard'
import FlightLayout from './FlightLayout'
import { useTrip } from './useTrip'

export default function FlightReviewPage() {
  const { traveller } = useBooking()
  const { total, seats } = useTrip()
  const [agreed, setAgreed] = useState(true)
  const navigate = useNavigate()

  return (
    <FlightLayout title="Review your booking" subtitle="A final look before secure payment.">
      <FlightCard price={total} />
      <Card title="Traveller & contact">
        <p className="mb-4 leading-[1.375rem] break-words">
          {traveller.name} · {traveller.type} · {traveller.gender}<br />{new Date(traveller.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}<br />{traveller.email} · {traveller.mobile}
        </p>
        <Button variant="outline" to="/flights/travellers">Edit Traveller Details</Button>
      </Card>
      <Card title="Seat">
        <p className="mb-4">{seats.length ? `Selected: ${seats.join(', ')}` : 'No seat selected. The airline will assign one.'}</p>
        <Button variant="outline" to="/flights/seats">{seats.length ? 'Change Seat' : 'Choose Seat'}</Button>
      </Card>
      <Card title="Apply an offer">
        <Field label="Promo code" placeholder="Enter code" />
        <p className="mt-4 text-xs text-muted">No discount applied. Sample fare total remains {inr(total)}.</p>
      </Card>
      <Card title="Ready to go?">
        <label className="mb-4 flex items-start gap-1.5 text-muted">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1" />
          I agree to the fare rules, Terms & Conditions and Privacy Policy.
        </label>
        <Button disabled={!agreed} onClick={() => navigate('/flights/payment')}>Continue to Secure Payment</Button>
      </Card>
    </FlightLayout>
  )
}
