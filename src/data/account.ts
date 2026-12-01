export const bookingViews = {
  upcoming: { title: 'My bookings', subtitle: 'Manage your journeys, tickets and cancellations.' },
  completed: { title: 'Completed bookings', subtitle: 'Past journeys, always close at hand.' },
  cancelled: { title: 'Cancelled bookings', subtitle: 'A clear record of your cancelled trips.' },
}

export const transactions = [
  { title: 'Flight booking · ₹5,420', ref: 'T2P-FL-261205', status: 'Success', to: '/account/bookings/flight' },
  { title: 'Bus booking · ₹944', ref: 'T2P-BS-261205', status: 'Success', to: '/buses/ticket' },
  { title: 'Mobile recharge · ₹299', ref: 'T2P-RC-261130', status: 'Success', to: '/recharge/mobile/success' },
  { title: 'Electricity bill · ₹1,840', ref: 'T2P-EB-261130', status: 'Success', to: '/recharge/electricity/paid' },
  { title: 'Mobile recharge · ₹299', ref: 'T2P-RC-261130-P', status: 'Pending', to: '/recharge/mobile/pending' },
  { title: 'Mobile recharge · ₹299', ref: 'T2P-RC-261130-F', status: 'Failed', to: '/recharge/mobile/failed' },
] as const

export const refunds = {
  pending: {
    heading: 'Pending review · CN-261130', booking: 'T2P-FL-261205', amount: 'Estimated refund ₹2,120',
    steps: ['✓ Request received · 30 Nov 2026', '◷ Cancellation approval · Awaiting airline confirmation', '○ Refund initiated · Not yet initiated', '○ Refund credited · Not yet credited'],
  },
  completed: {
    heading: 'Refund completed · CN-261108', booking: 'T2P-FL-261110', amount: 'Refund credited ₹2,100',
    steps: ['✓ Request received · 08 Nov 2026', '✓ Cancellation approved · 09 Nov 2026', '✓ Refund initiated · 10 Nov 2026', '✓ Refund credited · 14 Nov 2026'],
  },
}
