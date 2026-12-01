import type { ReactNode } from 'react'
import PageLayout from '../../components/layout/PageLayout'
import { flightSteps } from '../../data/flights'
import FlightSidebar from './FlightSidebar'
import ReturnFlightCard from './ReturnFlightCard'

interface Props {
  title: string
  subtitle: string
  children: ReactNode
}

export default function FlightLayout({ children, ...props }: Props) {
  return (
    <PageLayout {...props} crumbs={[{ label: 'Home', to: '/' }, { label: 'Flights', to: '/flights' }, { label: props.title }]} steps={flightSteps} sidebar={<FlightSidebar />}>
      <ReturnFlightCard />
      {children}
    </PageLayout>
  )
}
