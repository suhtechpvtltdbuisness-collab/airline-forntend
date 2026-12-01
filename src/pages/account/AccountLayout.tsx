import type { ReactNode } from 'react'
import PageLayout from '../../components/layout/PageLayout'
import AccountMenu from './AccountMenu'

interface Props {
  title: string
  subtitle: string
  /** Booking and payment screens show a breadcrumb in the design. */
  trail?: boolean
  children: ReactNode
}

const crumbs = [{ label: 'My Account', to: '/account' }, { label: 'Bookings & Payments', to: '/account/bookings' }]

export default function AccountLayout({ trail, ...props }: Props) {
  return <PageLayout {...props} crumbs={trail ? crumbs : undefined} menu={<AccountMenu />} />
}
