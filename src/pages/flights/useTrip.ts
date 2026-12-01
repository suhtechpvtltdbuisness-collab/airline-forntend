import { tripDetails } from '../../data/flights'
import { useBooking } from '../../context/BookingContext'

export function useTrip() {
  const { roundTrip } = useBooking()
  return { roundTrip, ...tripDetails[roundTrip ? 'round' : 'oneWay'] }
}
