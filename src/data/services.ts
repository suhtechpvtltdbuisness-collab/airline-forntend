import { Droplet, Flame, Monitor, Phone, ShieldCheck } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { BoltIcon, CarIcon, PhoneIcon, PostpaidIcon, WifiIcon } from '../components/ui/icons'

export interface Service {
  slug: string
  name: string
  noun: string
  blurb: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  amber?: boolean
}

export interface Biller extends Service {
  provider: string
  idLabel: string
  idShort: string
  account: string
  amount: number
  billNo: string
  order: string
  recharge?: boolean
}

export const mobileService: Service = { slug: 'mobile', name: 'Mobile', noun: 'mobile', blurb: 'Mobile recharge & plans', icon: PhoneIcon }

type Row = [string, string, string, string, Service['icon'], string, string, string, number]

const rows: Row[] = [
  ['electricity', 'Electricity', 'electricity', 'Pay your electricity bill', BoltIcon, 'BSES Rajdhani', 'Consumer / CA number', '102345678', 1840],
  ['dth', 'DTH', 'DTH', 'Top up your entertainment', Monitor, 'Tata Play', 'Subscriber ID', '1234567890', 500],
  ['broadband', 'Broadband', 'broadband', 'Keep your home connected', WifiIcon, 'Airtel Broadband', 'Account ID', '01123456789', 999],
  ['fastag', 'FASTag', 'FASTag', 'Recharge your toll balance', CarIcon, 'ICICI Bank FASTag', 'Vehicle registration', 'DL01AB1234', 500],
  ['water', 'Water Bill', 'water', 'Pay your water charges', Droplet, 'Delhi Jal Board', 'KNO / Consumer ID', '1234567890', 620],
  ['gas', 'Gas Bill', 'gas', 'Manage your gas bill', Flame, 'Indraprastha Gas', 'BP / Consumer number', '4000123456', 780],
  ['landline', 'Landline', 'landline', 'Pay your landline bill', Phone, 'BSNL', 'Landline number', '01123456789', 450],
  ['postpaid', 'Postpaid Mobile', 'postpaid mobile', 'Settle your mobile bill', PostpaidIcon, 'Airtel Postpaid', 'Mobile number', '98765 43210', 589],
  ['insurance', 'Insurance Premium', 'insurance premium', 'Pay your renewal premium', ShieldCheck, 'LIC', 'Policy number', '123456789', 2500],
]

export const billers: Biller[] = rows.map(([slug, name, noun, blurb, icon, provider, idLabel, account, amount], index) => {
  const code = index === 0 ? 'EB' : `UT${index}`
  return {
    slug, name, noun, blurb, icon, provider, idLabel, account, amount,
    amber: slug === 'electricity' || slug === 'broadband',
    idShort: slug === 'electricity' ? 'CA' : idLabel,
    billNo: index === 0 ? 'BRPL-261130-102' : `T2P-${code}-261130-BILL`,
    order: `T2P-${code}-261130`,
    recharge: slug === 'dth' || slug === 'fastag',
  }
})

export const services: Service[] = [mobileService, ...billers]

export const plans = [
  { price: 299, details: '1.5 GB/day · 28 days · Unlimited calls' },
  { price: 349, details: '2 GB/day · 28 days · Unlimited calls' },
  { price: 899, details: '2 GB/day · 90 days · Unlimited calls' },
]
