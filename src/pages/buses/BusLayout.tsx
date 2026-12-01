import type { ReactNode } from 'react'
import PageLayout from '../../components/layout/PageLayout'
import { busSteps } from '../../data/buses'
import BusSidebar from './BusSidebar'

interface Props {
  title: string
  subtitle: string
  children: ReactNode
}

export default function BusLayout(props: Props) {
  return <PageLayout {...props} crumbs={[{ label: 'Home', to: '/' }, { label: 'Buses', to: '/buses' }, { label: props.title }]} steps={busSteps} sidebar={<BusSidebar />} />
}
