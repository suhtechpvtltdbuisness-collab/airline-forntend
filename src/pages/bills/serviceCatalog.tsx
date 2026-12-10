import {
  ArrowLeftRight, Briefcase, Building2, Bus, Cable, Clapperboard, CreditCard, Droplet, FileWarning, Flame, Fuel, Gauge, GraduationCap,
  HandCoins, HeartHandshake, House, KeyRound, Landmark, Phone, PlugZap, ShieldCheck, Smartphone, Truck, Tv, Users,
  type LucideIcon,
} from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { BoltIcon, CarIcon, PhoneIcon, WifiIcon } from '../../components/ui/icons'
import { cn } from '../../utils/format'

type Icon = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>
type Tint = 'green' | 'amber' | 'navy' | 'blue'

// Soft tints from the site's own palette: green, yellow, navy and the Bharat Connect blue.
const TINTS: Record<Tint, string> = {
  green: 'bg-brand/10 text-brand',
  amber: 'bg-sun/30 text-[#9a6200]',
  navy: 'bg-navy/10 text-navy',
  blue: 'bg-[#3d68b0]/15 text-[#3d68b0]',
}

/** How each Bharat Connect category looks. The id is the category id the server sends. */
export const SERVICES: Record<string, { label: string; icon: Icon; tint: Tint }> = {
  'mobile-prepaid': { label: 'Mobile Prepaid', icon: PhoneIcon, tint: 'green' },
  postpaid: { label: 'Mobile Postpaid', icon: Smartphone, tint: 'blue' },
  dth: { label: 'DTH', icon: Tv, tint: 'amber' },
  broadband: { label: 'Broadband Postpaid', icon: WifiIcon, tint: 'blue' },
  landline: { label: 'Landline Postpaid', icon: Phone, tint: 'navy' },
  'cable-tv': { label: 'Cable TV', icon: Cable, tint: 'navy' },
  subscription: { label: 'Subscription', icon: Clapperboard, tint: 'amber' },
  electricity: { label: 'Electricity', icon: BoltIcon, tint: 'amber' },
  water: { label: 'Water', icon: Droplet, tint: 'blue' },
  gas: { label: 'Gas', icon: Flame, tint: 'amber' },
  'lpg-gas': { label: 'LPG Gas', icon: Fuel, tint: 'green' },
  'prepaid-meter': { label: 'Prepaid Meter', icon: Gauge, tint: 'green' },
  fastag: { label: 'Fastag', icon: CarIcon, tint: 'navy' },
  'ncmc-recharge': { label: 'NCMC Recharge', icon: Bus, tint: 'blue' },
  'ev-recharge': { label: 'EV Recharge', icon: PlugZap, tint: 'green' },
  'fleet-card-recharge': { label: 'Fleet Card Recharge', icon: Truck, tint: 'amber' },
  echallan: { label: 'eChallan', icon: FileWarning, tint: 'navy' },
  'credit-card': { label: 'Credit Card', icon: CreditCard, tint: 'blue' },
  'loan-repayment': { label: 'Loan Repayment', icon: Landmark, tint: 'navy' },
  insurance: { label: 'Insurance', icon: ShieldCheck, tint: 'green' },
  forex: { label: 'Forex', icon: ArrowLeftRight, tint: 'amber' },
  'national-pension-system': { label: 'National Pension System', icon: HandCoins, tint: 'blue' },
  'housing-society': { label: 'Housing Society', icon: House, tint: 'green' },
  rental: { label: 'Rental', icon: KeyRound, tint: 'navy' },
  'municipal-taxes': { label: 'Municipal Taxes', icon: Building2, tint: 'amber' },
  'municipal-services': { label: 'Municipal Services', icon: Building2, tint: 'blue' },
  'clubs-and-associations': { label: 'Clubs and Associations', icon: Users, tint: 'green' },
  'education-fees': { label: 'Education Fees', icon: GraduationCap, tint: 'blue' },
  donation: { label: 'Donation', icon: HeartHandshake, tint: 'amber' },
  'agent-collection': { label: 'Agent Collection', icon: Briefcase, tint: 'green' },
}

/** The hub shows services in these groups; a category the server adds later lands in "More services". */
export const GROUPS: { title: string; ids: string[] }[] = [
  { title: 'Mobile, DTH & Internet', ids: ['mobile-prepaid', 'postpaid', 'dth', 'broadband', 'landline', 'cable-tv', 'subscription'] },
  { title: 'Utilities', ids: ['electricity', 'water', 'gas', 'lpg-gas', 'prepaid-meter'] },
  { title: 'Travel & Transport', ids: ['fastag', 'ncmc-recharge', 'ev-recharge', 'fleet-card-recharge', 'echallan'] },
  { title: 'Finance & Insurance', ids: ['credit-card', 'loan-repayment', 'insurance', 'forex', 'national-pension-system'] },
  { title: 'Home, Society & Taxes', ids: ['housing-society', 'rental', 'municipal-taxes', 'municipal-services', 'clubs-and-associations'] },
  { title: 'Education & More', ids: ['education-fees', 'donation', 'agent-collection'] },
]

export const labelOf = (id: string, fallback = id) => SERVICES[id]?.label ?? fallback

/** The rounded, tinted square that holds a service's icon. */
export function ServiceIcon({ id, className, small }: { id: string; className?: string; small?: boolean }) {
  const { icon: Glyph, tint } = SERVICES[id] ?? { icon: Landmark, tint: 'navy' as Tint }
  return (
    <span className={cn('grid shrink-0 place-items-center rounded-2xl', small ? 'size-12' : className?.includes('size-') ? '' : 'size-14', TINTS[tint], className)}>
      <Glyph aria-hidden className={small ? 'size-6' : 'size-7'} />
    </span>
  )
}
