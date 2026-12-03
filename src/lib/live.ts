// The collection documents requests but no responses for these services.
// Only `quoteId` and `id` are confirmed; the other field names below are assumptions to verify.
export interface Priced { amount?: number; amountPaise?: number; price?: number; pricePaise?: number; farePaise?: number }

export const rupees = (item: Priced) => {
  const paise = item.amountPaise ?? item.pricePaise ?? item.farePaise
  return paise !== undefined ? paise / 100 : item.amount ?? item.price
}
