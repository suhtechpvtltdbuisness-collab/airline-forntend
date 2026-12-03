import { destinations as localDestinations, faqs as localFaqs, offers as localOffers } from '../data/home'
import { useApi } from './useApi'

export type Service = 'FLIGHT' | 'BUS' | 'RECHARGE' | 'BILL'
interface Offer { code: string; title: string; service: Service }

const services: Record<Service, { tag: string; to: string }> = {
  FLIGHT: { tag: 'Flight Booking Offers', to: '/flights' },
  BUS: { tag: 'Bus Booking Discounts', to: '/buses' },
  RECHARGE: { tag: 'Mobile Recharge Offers', to: '/recharge/mobile' },
  BILL: { tag: 'Bill Payment Offers', to: '/recharge' },
}
const order = Object.keys(services) as Service[]

// The local copy of each list is shown while loading and if the server cannot be reached.

export function useOffers() {
  const { data } = useApi<Offer[]>('/b2c/offers')
  const offers: Offer[] = data ?? localOffers.map((offer, index) => ({ ...offer, service: order[index] }))
  return [...offers]
    .sort((a, b) => order.indexOf(a.service) - order.indexOf(b.service))
    .map((offer) => ({ ...offer, ...(services[offer.service] ?? services.FLIGHT) }))
}

export function useDestinations() {
  const { data } = useApi<string[]>('/b2c/content/destinations')
  // Photos are bundled with the site, so only destinations with a photo can be shown.
  const known = data?.flatMap((name) => localDestinations.filter((item) => item.name === name))
  return known?.length ? known : localDestinations
}

export function useFaqs(fallback: string[][] = localFaqs) {
  const { data } = useApi<{ question: string; answer: string }[]>('/b2c/content/faqs')
  return data?.length ? data.map(({ question, answer }) => [question, answer]) : fallback
}
