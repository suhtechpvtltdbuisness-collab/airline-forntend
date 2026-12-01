import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useBooking } from '../../context/BookingContext'
import { mobileStatuses } from './mobileStatuses'
import RechargeLayout from './RechargeLayout'

export default function MobileStatusPage({ status }: { status: keyof typeof mobileStatuses }) {
  const { mobile } = useBooking()
  const { title, subtitle, heading, lines, highlight, note, actions } = mobileStatuses[status]

  return (
    <RechargeLayout title={title} subtitle={subtitle}>
      <Card title={heading}>
        <p className="leading-[1.375rem] whitespace-pre-line">{lines(mobile.number).join('\n')}</p>
        {highlight && <p className="mt-4 text-xl font-semibold text-brand">{highlight}</p>}
        {note && <p className="mt-4 leading-[1.375rem] text-muted">{note}</p>}
        <div className="mt-4 space-y-4">
          {actions.map(([label, to], index) => (
            <Button key={label} variant={index ? 'outline' : 'primary'} to={to} onClick={to ? undefined : () => window.print()}>{label}</Button>
          ))}
        </div>
      </Card>
    </RechargeLayout>
  )
}
