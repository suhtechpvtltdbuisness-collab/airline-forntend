import { Plane } from 'lucide-react'
import { BusIcon, ReceiptIcon } from '../../components/ui/icons'

export type Tab = 'flights' | 'buses' | 'recharge'

export const tabs = [
  { id: 'flights' as Tab, label: 'Flights', icon: Plane },
  { id: 'buses' as Tab, label: 'Buses', icon: BusIcon },
  { id: 'recharge' as Tab, label: 'Recharge & Bills', icon: ReceiptIcon },
]

export type FieldIcon = 'pin' | 'calendar' | 'people' | 'phone' | 'grid' | 'building' | 'rupee'

export interface Option { value: string; label: string }

export type SearchField = { name: string; label: string; icon: FieldIcon; optional?: boolean } & (
  | { type: 'select'; options: Option[] }
  | { type: 'date'; after?: string }
  | { type: 'people' }
  | { type: 'class' }
  | { type: 'text'; pattern: string; hint: string; numeric?: boolean }
)

export interface Lists { airports: Option[]; cities: Option[]; operators: Option[] }

const same = (...values: string[]): Option[] => values.map((value) => ({ value, label: value }))

// Used while the server's lists are loading or unavailable.
export const fallback: Lists = {
  airports: [
    ['DEL', 'Delhi'], ['BOM', 'Mumbai'], ['BLR', 'Bengaluru'], ['MAA', 'Chennai'], ['CCU', 'Kolkata'], ['HYD', 'Hyderabad'],
    ['GOI', 'Goa'], ['PNQ', 'Pune'], ['AMD', 'Ahmedabad'], ['JAI', 'Jaipur'], ['COK', 'Kochi'], ['SXR', 'Srinagar'],
  ].map(([value, city]) => ({ value, label: `${city} (${value})` })),
  cities: same('Delhi', 'Jaipur', 'Mumbai', 'Pune', 'Bengaluru', 'Hyderabad', 'Chennai', 'Goa', 'Manali', 'Chandigarh'),
  operators: [{ value: 'airtel', label: 'Airtel' }, { value: 'jio', label: 'Jio' }, { value: 'vi', label: 'Vi' }, { value: 'bsnl', label: 'BSNL' }],
}

export const searchFields = (tab: Tab, roundTrip: boolean, lists: Lists): SearchField[] => {
  const place = (name: string, label: string, options: Option[]): SearchField => ({ name, label, icon: 'pin', type: 'select', options })
  if (tab === 'flights') return [
    place('from', 'From City', lists.airports),
    place('to', 'To City', lists.airports),
    { name: 'date', label: 'Departure', icon: 'calendar', type: 'date' },
    ...(roundTrip ? [{ name: 'return', label: 'Return', icon: 'calendar', type: 'date', after: 'date' } as const] : []),
    { name: 'people', label: 'Passengers', icon: 'people', type: 'people' },
    { name: 'cabin', label: roundTrip ? 'Departure Class' : 'Class', icon: 'people', type: 'class' },
    ...(roundTrip ? [{ name: 'returnCabin', label: 'Return Class', icon: 'people', type: 'class' } as const] : []),
  ]
  if (tab === 'buses') return [
    place('from', 'From City', lists.cities),
    place('to', 'To City', lists.cities),
    { name: 'date', label: 'Journey Date', icon: 'calendar', type: 'date' },
    { name: 'return', label: roundTrip ? 'Return Date' : 'Return (optional)', icon: 'calendar', type: 'date', after: 'date', optional: !roundTrip },
  ]
  return [
    { name: 'category', label: 'Service Category', icon: 'grid', type: 'select', options: [{ value: 'mobile', label: 'Mobile' }, { value: 'electricity', label: 'Electricity' }, { value: 'dth', label: 'DTH' }, { value: 'broadband', label: 'Broadband' }, { value: 'fastag', label: 'FASTag' }] },
    { name: 'number', label: 'Mobile / Consumer ID', icon: 'phone', type: 'text', pattern: '[A-Za-z0-9]{6,20}', hint: '6 to 20 letters or digits' },
    { name: 'operator', label: 'Operator', icon: 'building', type: 'select', options: lists.operators, optional: true },
    { name: 'amount', label: 'Amount', icon: 'rupee', type: 'text', pattern: '[0-9]{1,6}', hint: 'Whole rupees', numeric: true, optional: true },
  ]
}

export const submitLabels: Record<Tab, string> = { flights: 'Search Flights', buses: 'Search Buses', recharge: 'Continue' }
