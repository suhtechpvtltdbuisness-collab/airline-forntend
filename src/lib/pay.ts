import { ApiError, customerClient } from './api'

/**
 * Sends the customer to CCAvenue's payment page. Returns false when the server has no gateway
 * set up, so the caller can say so.
 */
export async function payWithGateway(orderId: string): Promise<boolean> {
  let checkout: { action: string; fields: Record<string, string> }
  try {
    checkout = await customerClient.call(`/b2c/orders/${encodeURIComponent(orderId)}/pay`, { method: 'POST', auth: true })
  } catch (error) {
    if (error instanceof ApiError && error.status === 503) return false
    throw error
  }
  // A real form post, because the browser has to leave for CCAvenue.
  const form = document.createElement('form')
  form.method = 'POST'
  form.action = checkout.action
  for (const [name, value] of Object.entries(checkout.fields)) {
    const input = document.createElement('input')
    Object.assign(input, { type: 'hidden', name, value })
    form.append(input)
  }
  document.body.append(form)
  form.submit()
  return true
}
