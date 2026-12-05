import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Passenger, Traveller } from '../types/booking'

const contact = { email: 'aarav.sharma@example.com', mobile: '9876543210' }

const initial = {
  roundTrip: false,
  cabin: 'Economy',
  returnCabin: 'Economy',
  traveller: { name: 'Aarav Sharma', gender: 'Male', dob: '1994-08-15', type: 'Adult', ...contact } as Traveller,
  passenger: { name: 'Aarav Sharma', age: '32', gender: 'Male', ...contact } as Passenger,
  seat: 'L7' as string | null,
  flightSeats: { out: [] as string[], back: [] as string[] },
  boarding: 0,
  dropping: 0,
  mobile: { number: '98765 43210', operator: 'Jio', circle: 'Delhi NCR' },
  accounts: {} as Record<string, string>,
}

type State = typeof initial
type Store = State & { update: (patch: Partial<State>) => void }

const BookingContext = createContext<Store | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initial)
  const update = (patch: Partial<State>) => setState((prev) => ({ ...prev, ...patch }))
  return <BookingContext.Provider value={{ ...state, update }}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const store = useContext(BookingContext)
  if (!store) throw new Error('useBooking must be used inside BookingProvider')
  return store
}
