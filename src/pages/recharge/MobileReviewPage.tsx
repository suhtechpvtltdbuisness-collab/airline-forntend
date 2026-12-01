import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { useBooking } from '../../context/BookingContext'
import { plans } from '../../data/services'
import RechargeLayout from './RechargeLayout'

const rows = [['Plan amount', '₹299'], ['Convenience fee', '₹0'], ['Discount', '₹0']]

export default function MobileReviewPage() {
  const { mobile } = useBooking()
  const [agreed, setAgreed] = useState(true)
  const navigate = useNavigate()

  return (
    <RechargeLayout title="Review your recharge" subtitle="Double-check your number and selected plan.">
      <Card title="Recharge summary">
        <p className="leading-[1.375rem]">{mobile.operator} prepaid · {mobile.circle}<br />Mobile: {mobile.number}<br />Plan: {plans[0].details}</p>
        <dl className="mt-4 max-w-60 leading-[1.375rem] text-muted">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between"><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <p className="my-4 text-[1.75rem]/9 font-bold text-navy">Total payable&nbsp; ₹299</p>
        <Field label="Offer code" placeholder="Enter code (optional)" />
        <label className="my-4 flex items-center gap-1 text-xs text-muted">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          I have checked the mobile number and plan details.
        </label>
        <Button disabled={!agreed} onClick={() => navigate('/recharge/mobile/payment')}>Pay ₹299</Button>
      </Card>
    </RechargeLayout>
  )
}
