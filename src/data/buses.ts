import type { Bus } from '../types/booking'

export const buses: Bus[] = [
  { id: 'zingbus', operator: 'Zingbus', depart: '22:00', arrive: '04:00', price: 899 },
  { id: 'intrcity', operator: 'IntrCity SmartBus', depart: '23:00', arrive: '05:00', price: 999 },
  { id: 'rsrtc', operator: 'RSRTC', depart: '21:30', arrive: '03:30', price: 749 },
]

export const busSteps = ['Search', 'Bus', 'Seats', 'Boarding', 'Passenger', 'Payment', 'Ticket']

export const seats = Array.from({ length: 18 }, (_, i) => `L${i + 1}`)
export const bookedSeats = ['L5', 'L10', 'L15']
export const femaleSeats = ['L8']

export const boardingPoints = [
  { time: '22:00', name: 'Kashmere Gate ISBT', note: 'Gate 3, near the metro exit' },
  { time: '22:30', name: 'Dhaula Kuan', note: 'Metro pillar 98, service road' },
]

export const droppingPoints = [
  { time: '04:00', name: 'Sindhi Camp Bus Stand', note: '06 Dec 2026 · Main entrance' },
  { time: '04:20', name: 'Narayan Singh Circle', note: '' },
]

export const busBookingId = 'T2P-BS-261205'
