import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from './Button'
import Card from './Card'

interface Props {
  heading?: string
  next: string
  back?: string
  children: ReactNode
}

/** Prototype hand-off: no payment gateway is integrated, so this only advances to the ticket. */
export default function HostedPayment({ heading, next, back, children }: Props) {
  const navigate = useNavigate()
  return (
    <Card title="CCAvenue · Hosted payment">
      {heading && <p className="mb-4 text-[1.75rem]/9 font-bold text-navy">{heading}</p>}
      <div className="mb-4 space-y-4 leading-[1.375rem]">{children}</div>
      <Button onClick={() => navigate(next)}>Proceed to CCAvenue</Button>
      <p className="mt-4 text-xs font-medium text-brand">Prototype only · No money will be charged.</p>
      {back && <Button variant="outline" to={back} className="mt-4">Back to Review</Button>}
    </Card>
  )
}
