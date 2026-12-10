import type { ReactNode } from 'react'
import PageLayout, { type Crumb } from '../../components/layout/PageLayout'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import BrandMark from './BrandMark'

const home: Crumb[] = [{ label: 'Home', to: '/' }, { label: 'Recharge & Bills', to: '/recharge' }]

const sidebar = (
  <>
    <Card title="Bharat Connect">
      <div className="space-y-3">
        <Button variant="outline" to="/recharge">Pay Bills</Button>
        <Button variant="outline" to="/recharge/bills/transactions">Search Transaction</Button>
        <Button variant="outline" to="/recharge/bills/complaints">Raise Complaint</Button>
        <Button variant="outline" to="/recharge/bills/complaints/track">Track Complaint</Button>
      </div>
    </Card>
    <Card title="Pay with care">
      <p className="leading-[1.375rem] text-muted">Check the consumer number before paying. Never share your UPI PIN or banking OTP.</p>
    </Card>
  </>
)

interface Props {
  title: string
  subtitle: string
  /** The screen's name in the Bharat Connect strip, such as "Selection of Biller". */
  screen?: string
  /** 'none' on the success and receipt screens, which carry the biller logo and B Assured instead. */
  mark?: 'bharat-connect' | 'none'
  crumbs?: Crumb[]
  children: ReactNode
}

/**
 * Every bill page. Brand rule (Bharat Connect partner guidelines, stage 2): the horizontal logo,
 * 83 x 30 px, sits at the top right of the page on white with optimum visibility.
 */
export default function BillLayout({ mark = 'bharat-connect', screen, crumbs = [], ...props }: Props) {
  const banner = mark === 'none' ? undefined : (
    <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-line bg-white px-5 py-3">
      <p className="text-sm font-semibold text-navy">
        Bharat Connect{screen && <span className="font-normal text-muted"> · {screen}</span>}
      </p>
      <BrandMark name="bharat-connect" />
    </div>
  )
  return (
    // Brand rule: the logos sit on white.
    <div className="[&>div]:bg-white">
      <PageLayout {...props} banner={banner} crumbs={[...home, ...crumbs]} sidebar={sidebar} />
    </div>
  )
}
