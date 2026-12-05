import { seatPrice, tripDetails } from '../../data/flights'
import { cabinLabel } from '../../lib/cabin'
import { useBooking } from '../../context/BookingContext'

export function useTrip() {
  const { roundTrip, cabin, returnCabin, flightSeats } = useBooking()
  const cabins = roundTrip ? `Departure: ${cabinLabel(cabin)} · Return: ${cabinLabel(returnCabin)}` : cabinLabel(cabin)
  const trip = tripDetails[roundTrip ? 'round' : 'oneWay']
  const seats = [...flightSeats.out, ...(roundTrip ? flightSeats.back : [])]
  const seatFee = seats.length * seatPrice
  // `total` includes the chosen seats; `fareTotal` is the price before them.
  return { ...trip, roundTrip, cabin, returnCabin, cabins, seats, seatFee, fareTotal: trip.total, total: trip.total + seatFee }
}
