import { Plane } from 'lucide-react'
import { BusIcon, ReceiptIcon } from '../../components/ui/icons'

export type Tab = 'flights' | 'buses' | 'recharge'

export const tabs = [
  { id: 'flights' as Tab, label: 'Flights', icon: Plane },
  { id: 'buses' as Tab, label: 'Buses', icon: BusIcon },
  { id: 'recharge' as Tab, label: 'Recharge & Bills', icon: ReceiptIcon },
]

export type FieldIcon = 'pin' | 'calendar' | 'people' | 'phone' | 'grid' | 'building' | 'rupee'

export interface SearchField {
  label: string
  value: string
  icon: FieldIcon
  select?: boolean
}

const field = (label: string, icon: FieldIcon, select = true): SearchField => ({ label, value: '', icon, select })

export const searchFields = (tab: Tab, roundTrip: boolean): SearchField[] =>
  ({
    flights: [
      field('From City', 'pin'),
      field('To City', 'pin'),
      field(roundTrip ? 'Departure / Return' : 'Departure', 'calendar'),
      field('Passengers & Class', 'people'),
    ],
    buses: [
      field('From City', 'pin'),
      field('To City', 'pin'),
      field('Journey Date', 'calendar'),
      field('Return (optional)', 'calendar'),
    ],
    recharge: [
      field('Service Category', 'grid'),
      field('Mobile / Consumer ID', 'phone', false),
      field('Operator', 'building'),
      field('Amount', 'rupee', false),
    ],
  })[tab]

export const submitLabels: Record<Tab, string> = { flights: 'Search Flights', buses: 'Search Buses', recharge: 'Continue' }
