import type { ReactNode } from 'react'
import PageLayout, { type Crumb } from '../../components/layout/PageLayout'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import BrandMark from './BrandMark'

const home: Crumb[] = [{ label: 'Home', to: '/' }, { label: 'Recharge & Bills', to: '/recharge' }]

const sidebar = (
  <>
    <Card title="Your bill payments">
      <div className="space-y-3">
        <Button variant="outline" to="/recharge/bills/transactions">Search Transaction</Button>
        <Button variant="outline" to="/recharge/bills/complaints">Raise or Track Complaint</Button>
      </div>
    </Card>
    <Card title="Pay with care">
      <p className="leading-[1.375rem] text-muted">Check the consumer number before paying. Never share your UPI PIN or banking OTP.</p>
    </Card>
  </>
)

interface Props { title: string; subtitle: string; mark?: 'bharat-connect' | 'b-assured'; crumbs?: Crumb[]; children: ReactNode }

/** Every bill page: the brand logo stays fixed at the top right. */
export default function BillLayout({ mark = 'bharat-connect', crumbs = [], ...props }: Props) {
  return (
    // Brand rule: the logos sit on white.
    <div className="relative [&>div:last-child]:bg-white">
      <div className="absolute top-3 right-4 z-10 lg:right-20"><BrandMark name={mark} /></div>
      <PageLayout {...props} crumbs={[...home, ...crumbs]} sidebar={sidebar} />
    </div>
  )
}
