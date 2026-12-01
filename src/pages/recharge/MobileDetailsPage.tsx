import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { useBooking } from '../../context/BookingContext'
import { formValues } from '../../utils/form'
import RechargeLayout from './RechargeLayout'

export default function MobileDetailsPage() {
  const { mobile, update } = useBooking()
  const navigate = useNavigate()
  const submit = (event: FormEvent<HTMLFormElement>) => {
    update({ mobile: formValues<typeof mobile>(event) })
    navigate('/recharge/mobile/plans')
  }

  return (
    <RechargeLayout title="Mobile recharge details" subtitle="Choose a plan for the number below.">
      <Card title="Your mobile details">
        <form onSubmit={submit} className="space-y-4">
          <Field label="Mobile number" name="number" type="tel" pattern="[0-9]{5} ?[0-9]{5}" defaultValue={mobile.number} required />
          <Field label="Operator" name="operator" defaultValue={mobile.operator} options={['Jio']} />
          <Field label="Circle" name="circle" defaultValue={mobile.circle} options={['Delhi NCR', 'Mumbai', 'Karnataka']} />
          <p className="text-xs text-muted">Confirm the operator and circle before continuing.</p>
          <Button type="submit">View Plans</Button>
        </form>
      </Card>
    </RechargeLayout>
  )
}
