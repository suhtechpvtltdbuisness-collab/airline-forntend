import type { Flight } from '../types/booking'

export const flights: Flight[] = [
  { id: '6E2031', airline: 'IndiGo', code: '6E 2031', depart: '08:00', arrive: '10:10', price: 5420, minutes: 130 },
  { id: 'AI865', airline: 'Air India', code: 'AI 865', depart: '12:30', arrive: '14:45', price: 5980, minutes: 135 },
  { id: 'QP1120', airline: 'Akasa Air', code: 'QP 1120', depart: '18:10', arrive: '20:25', price: 5650, minutes: 135 },
]

export const flightSteps = ['1  Search', '2  Flight', '3  Travellers', '4  Seat', '5  Review', '6  Payment', '7  Ticket'].map((s) => s.replace('  ', '  '))

export const seatPrice = 300

export const tripDetails = {
  oneWay: { label: 'One way', total: 5420, bookingId: 'T2P-FL-261205', pnr: 'Q7LM2K', fare: [4499, 621, 300] },
  round: { label: 'Round trip', total: 10840, bookingId: 'T2P-FR-261205', pnr: 'Q7LM2R', fare: [8998, 1242, 600] },
}
