import { Send } from 'lucide-react'
import { BusIcon, ReceiptIcon } from '../../components/ui/icons'

export type Tab = 'flights' | 'buses' | 'recharge'

export const tabs = [
  { id: 'flights' as Tab, label: 'Flights', icon: Send },
  { id: 'buses' as Tab, label: 'Buses', icon: BusIcon },
  { id: 'recharge' as Tab, label: 'Recharge & Bills', icon: ReceiptIcon },
]

export interface SearchField {
  label: string
  value: string
  select?: boolean
}

const field = (label: string, value: string, select = true): SearchField => ({ label, value, select })

export const searchFields = (tab: Tab, roundTrip: boolean): SearchField[] =>
  ({
    flights: [
      field('From city', 'New Delhi (DEL)'),
      field('To city', 'Mumbai (BOM)'),
      roundTrip ? field('Departure / Return', '05 Dec / 12 Dec 2026', false) : field('Departure', '05 Dec 2026'),
      field('Passengers & class', '1 Adult · Economy'),
    ],
    buses: [
      field('From city', 'Delhi'),
      field('To city', 'Jaipur'),
      field('Journey date', '05 Dec 2026'),
      field('Return (optional)', 'Add return date', false),
    ],
    recharge: [
      field('Service Category', 'Mobile'),
      field('Mobile / Consumer ID', '98765 43210', false),
      field('Operator', 'Jio'),
      field('Amount', 'Choose a plan', false),
    ],
  })[tab]

export const submitLabels: Record<Tab, string> = { flights: 'Search Flights', buses: 'Search Buses', recharge: 'Continue' }
