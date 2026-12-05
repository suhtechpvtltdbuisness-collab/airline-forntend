export const cabinClasses = ['Economy', 'Premium Economy', 'Business', 'First Class']

export const cabinLabel = (value: string) => (value === 'First Class' || value === 'Premium Economy' ? value : `${value} Class`)

/** Reads a class from the URL; anything unknown or missing means Economy. */
export const readCabin = (value: string | null) => (value && cabinClasses.includes(value) ? value : cabinClasses[0])

/**
 * Proposed API contract, off until the backend supports it (it rejects unknown keys with a 400):
 *  - search takes `cabinClass` and returns fares for that class
 *  - `quoteId` is tied to the class, so the booking body does not change
 *  - orders return `cabinClass`
 */
export const cabinApi = import.meta.env?.VITE_FLIGHT_CABIN_API === 'true'

const codes: Record<string, string> = { Economy: 'ECONOMY', 'Premium Economy': 'PREMIUM_ECONOMY', Business: 'BUSINESS', 'First Class': 'FIRST' }

export const cabinParam = (value: string): Record<string, string> => (cabinApi ? { cabinClass: codes[value] } : {})

/** The label for a `cabinClass` code from the server, or '' if it is missing or unknown. */
export const cabinFromCode = (code?: string) => {
  const name = cabinClasses.find((value) => codes[value] === code)
  return name ? cabinLabel(name) : ''
}

// Shown while the class cannot be sent to the server.
export const cabinNotice = 'Fares shown are not specific to a cabin class. The class is not yet sent to the airline with your booking.'

/**
 * The cabin classes of a live search. A round trip is two one-way searches: `leg=return` marks the
 * second one, where `cabin` is still the departure class and `returnCabin` the return class.
 */
export function readTripCabins(params: URLSearchParams) {
  const departure = readCabin(params.get('cabin'))
  const back = params.has('returnCabin') ? readCabin(params.get('returnCabin')) : null
  const current = params.get('leg') === 'return' && back ? back : departure
  const summary = back ? `Departure: ${cabinLabel(departure)} · Return: ${cabinLabel(back)}` : cabinLabel(departure)
  const query: Record<string, string> = { cabin: departure, ...(back && { returnCabin: back }), ...(params.get('leg') === 'return' && { leg: 'return' }) }
  return { current, summary, query }
}
