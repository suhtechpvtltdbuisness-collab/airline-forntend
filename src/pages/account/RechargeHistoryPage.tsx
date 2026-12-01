import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import AccountLayout from './AccountLayout'

const history = [
  { title: 'Jio mobile recharge', detail: '98765 43210 · ₹299 · Success', receipt: '/recharge/mobile/success' },
  { title: 'BSES Rajdhani electricity', detail: 'CA 102345678 · ₹1,840 · Success', receipt: '/recharge/electricity/paid' },
]

export default function RechargeHistoryPage() {
  return (
    <AccountLayout title="Recharge History" subtitle="Your recent recharges and utility payments.">
      {history.map(({ title, detail, receipt }) => (
        <Card lift key={title} title={title}>
          <p className="text-brand">{detail}</p>
          <p className="my-4 text-xs text-muted">30 November 2026</p>
          <Button variant="outline" to={receipt}>View Receipt</Button>
        </Card>
      ))}
    </AccountLayout>
  )
}
