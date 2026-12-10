import type { ReactNode } from 'react'
import PageLayout, { type Crumb } from '../../components/layout/PageLayout'
import Card from '../../components/ui/Card'
import BrandMark from './BrandMark'
import QuickMenu from './QuickMenu'

const home: Crumb[] = [{ label: 'Home', to: '/' }, { label: 'Recharge & Bills', to: '/recharge' }]

// The Quick Menu sits on the left of every bill page, as on the service pages.
const menu = (
  <div className="space-y-4">
    <QuickMenu />
    <Card title="Pay with care">
      <p className="leading-[1.375rem] text-muted">Check the consumer number before paying. Never share your UPI PIN or banking OTP.</p>
    </Card>
  </div>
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
  // Brand rule: the logo sits at the top right of the page, on white.
  const logo = mark === 'none' ? undefined : (
    <div className="flex shrink-0 flex-col items-end gap-1 rounded-xl border border-line bg-white px-3 py-2">
      <BrandMark name="bharat-connect" />
      {screen && <span className="text-[0.625rem] font-medium text-muted">{screen}</span>}
    </div>
  )
  return (
    <div className="[&>div]:bg-white">
      <PageLayout {...props} titleAside={logo} crumbs={[...home, ...crumbs]} menu={menu} />
    </div>
  )
}
