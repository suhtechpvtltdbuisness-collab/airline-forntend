import type { SVGProps } from 'react'

type Props = SVGProps<SVGSVGElement>

/** Icons traced from the design; Lucide's equivalents have visibly different shapes. */
const icon = (viewBox: string, d: string, strokeWidth: number) =>
  function Icon(props: Props) {
    return (
      <svg viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
        <path d={d} />
      </svg>
    )
  }

export const BusIcon = icon('4 4 24 24', 'M9.5 7h9a3.5 3.5 0 0 1 3.5 3.500v9a3.500 3.500 0 0 1-3.500 3.500h-9A3.500 3.500 0 0 1 6 19.500v-9A3.500 3.500 0 0 1 9.500 7ZM6 15h16M10 7v8M10 19h.01M18 19h.01M10 23v3M18 23v3', 2)
export const ReceiptIcon = icon('3 4 24 24', 'M9.5 6H21v18.500l-2-1.300-1.900 1.300-1.900-1.300-1.900 1.300-1.900-1.300-1.900 1.300ZM12.500 10.500h5.500M12.500 14h5.500M12.500 17.700h4', 2)
export const PhoneIcon = icon('4 2 40 40', 'M18 5.500h12a4 4 0 0 1 4 4v25a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4v-25a4 4 0 0 1 4-4ZM22.500 32h3', 2.4)
export const BoltIcon = icon('4 2 40 40', 'M25.800 5v14h12.700L21 39V25H10.500Z', 2.4)
export const WifiIcon = icon('4 2 40 40', 'M7.500 16q16.500-14.500 33 0M12.500 22.500q11.500-10.500 23 0M17.500 29q6.500-7 13 0M24 35.500h.01', 2.6)
export const CarIcon = icon('4 2 40 40', 'M7.500 22l5.500-12h22l6 12M7.500 22H41v14h-5v-5H12.500v5h-5ZM14 26h3M31 26h3', 2.4)
export const PostpaidIcon = icon('4 2 40 40', 'M16 5.500h16a2 2 0 0 1 2 2v29a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2v-29a2 2 0 0 1 2-2ZM19 13h10M19 19h10M22.500 32h3', 2.4)
export const UserIcon = icon('4 4 20 20', 'M14 5.500a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM6.800 22.500v-2.700a7.300 7.300 0 0 1 14.600 0v2.700Z', 1.8)
