import { ChevronLeft, ChevronRight, Info } from 'lucide-react'
import { useState } from 'react'
import SeatTile, { SeatLegend } from '../../components/ui/SeatTile'
import { cn } from '../../utils/format'

// There is no flight seat API yet, so this layout and its booked seats are sample data.
const pages = [1, 9, 17]
const booked = ['6A', '6F', '10C', '12D', '19B', '22E']
const columns = ['A', 'B', 'C', '', 'D', 'E', 'F']
const grid = 'grid grid-cols-[1.5rem_repeat(3,auto)_minmax(0.75rem,6rem)_repeat(3,auto)] items-center justify-center gap-x-1.5 sm:gap-x-4'
const arrow = 'absolute top-1 z-10 grid size-8 sm:top-1/2 sm:size-12 sm:-translate-y-1/2 place-items-center rounded-full bg-white text-[#2563d9] shadow-[0_0.25rem_1rem_rgb(7_29_73/0.18)] disabled:opacity-40'

export default function SeatCabin({ selected, onToggle, price }: { selected: string[]; onToggle: (seat: string) => void; price?: string }) {
  const [page, setPage] = useState(0)

  return (
    <section className="card overflow-hidden bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8ecf6] px-6 py-4">
        <SeatLegend states={['available', 'selected', 'premium', 'booked']} />
        {price && (
          <p className="flex items-center gap-2.5 text-sm font-medium text-navy">
            <Info aria-hidden className="size-5 text-[#2563d9]" /> Seat Price
            <span className="rounded-lg bg-[#eef3fd] px-3 py-1.5 font-bold">{price} <span className="font-semibold text-[#2563d9]">/ seat</span></span>
          </p>
        )}
      </div>
      <div className="relative overflow-hidden py-3">
        {/* The curved cabin walls with their windows. */}
        {['left-0', 'right-0 -scale-x-100'].map((side) => (
          <svg key={side} aria-hidden viewBox="0 0 150 460" preserveAspectRatio="none" className={cn('absolute inset-y-0 hidden h-full w-[16%] sm:block', side)}>
            <path d="M118 0C55 80 36 160 40 250s28 150 72 210h38c-52-70-82-140-84-215C64 160 90 75 150 0Z" fill="#dbe6fb" />
            {[105, 188, 281].map((y) => <rect key={y} x="49" y={y} width="30" height="58" rx="10" fill="#f4f7fe" stroke="#b9ccf3" strokeWidth="2" />)}
          </svg>
        ))}
        <button type="button" aria-label="Previous rows" disabled={page === 0} onClick={() => setPage(page - 1)} className={cn(arrow, 'left-2 sm:left-4')}><ChevronLeft /></button>
        <button type="button" aria-label="Next rows" disabled={page === pages.length - 1} onClick={() => setPage(page + 1)} className={cn(arrow, 'right-2 sm:right-4')}><ChevronRight /></button>
        <div className="relative space-y-1.5 px-1 pt-9 sm:pt-0">
          <div className={cn(grid, 'text-sm font-bold text-navy')}>
            <span />
            {columns.map((column) => <span key={column} className={column ? 'w-7 text-center min-[26rem]:w-9 sm:w-[2.9375rem]' : undefined}>{column}</span>)}
          </div>
          {Array.from({ length: 8 }, (_, index) => pages[page] + index).map((row) => (
            <div key={row} className={grid}>
              <span className="text-center text-sm font-bold text-navy">{row}</span>
              {columns.map((column) => {
                if (!column) return <span key="aisle" />
                const seat = `${row}${column}`
                return <SeatTile key={seat} number={seat} shape="size-7 min-[26rem]:size-9 sm:size-[2.9375rem]" state={booked.includes(seat) ? 'booked' : selected.includes(seat) ? 'selected' : row === 1 ? 'premium' : 'available'} onClick={() => onToggle(seat)} />
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
