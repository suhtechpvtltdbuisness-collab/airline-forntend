import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { boardingPoints, droppingPoints } from '../../data/buses'
import { useBooking } from '../../context/BookingContext'
import BusCard from './BusCard'
import BusLayout from './BusLayout'

export default function BusReviewPage() {
  const { passenger, seat, boarding, dropping } = useBooking()
  const [agreed, setAgreed] = useState(true)
  const navigate = useNavigate()
  const from = boardingPoints[boarding]
  const to = droppingPoints[dropping]

  return (
    <BusLayout title="Review your bus booking" subtitle="Check your seat, pickup point and contact details.">
      <BusCard>
        <p className="mt-4 leading-[1.375rem]">
          Seat {seat ?? '—'} · Lower sleeper<br />Board: {from.time} · {from.name}, Delhi<br />Drop: {to.time} · {to.name}, Jaipur · 06 Dec
        </p>
      </BusCard>
      <Card title="Passenger">
        <p className="leading-[1.375rem] break-words">{passenger.name} · {passenger.age} · {passenger.gender}<br />{passenger.mobile}<br />{passenger.email}</p>
      </Card>
      <Card title="Cancellation policy">
        <p className="leading-[1.375rem] text-muted">Refund eligibility and operator fees depend on cancellation time. Review the displayed operator policy before confirming.</p>
        <label className="my-4 flex items-center gap-1 text-xs text-muted">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          I agree to the booking terms and cancellation policy.
        </label>
        <Button disabled={!agreed || !seat} onClick={() => navigate('/buses/payment')}>Continue to Secure Payment</Button>
      </Card>
    </BusLayout>
  )
}
