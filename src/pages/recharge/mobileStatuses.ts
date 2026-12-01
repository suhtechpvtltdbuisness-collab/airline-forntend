type Action = [label: string, to?: string]

export interface MobileStatus {
  title: string
  subtitle: string
  heading: string
  lines: (number: string) => string[]
  highlight?: string
  note?: string
  actions: Action[]
}

const when = '30 November 2026 · 17:35 IST'
const history: Action = ['View Payment History', '/account/payments']

export const mobileStatuses: Record<'success' | 'failed' | 'pending' | 'confirmed', MobileStatus> = {
  success: {
    title: 'Recharge successful', subtitle: 'Your plan is ready. Keep this receipt for your records.', heading: '✓ ₹299 · Paid successfully',
    lines: (n) => ['Transaction ID  T2P-RC-261130', when, `Jio · ${n}`, '1.5 GB/day · 28 days · Unlimited calls'],
    highlight: 'Status: Success', actions: [['Download Receipt'], history, ['Back to Home', '/']],
  },
  failed: {
    title: 'Payment unsuccessful', subtitle: 'Your recharge was not completed.', heading: 'Payment failed',
    lines: (n) => [`₹299 · Jio · ${n}`, 'Transaction ID  T2P-RC-261130-F', when],
    note: 'If your account was debited, check with your bank and track the transaction in Payment History before trying again.',
    actions: [['Retry Payment', '/recharge/mobile/payment'], ['Contact Support', '/help/contact']],
  },
  pending: {
    title: 'Payment is processing', subtitle: 'We’re waiting for confirmation from the payment provider.', heading: 'Pending · ₹299',
    lines: (n) => [`Jio · ${n}`, 'Transaction ID  T2P-RC-261130-P', when],
    note: 'Please don’t pay again while this transaction is pending. Refresh the status or return to Payment History later.',
    actions: [['Check Status', '/recharge/mobile/confirmed'], history],
  },
  confirmed: {
    title: 'Payment confirmed', subtitle: 'Your recharge has been confirmed by the provider.', heading: 'Success · ₹299',
    lines: (n) => [`Jio · ${n}`, 'Transaction ID  T2P-RC-261130-P', when],
    note: 'The provider has confirmed your recharge. Your plan is now active.', actions: [['Download Receipt'], history],
  },
}
