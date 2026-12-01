import { useParams } from 'react-router-dom'
import { useBooking } from '../../context/BookingContext'
import { billers } from '../../data/services'

export function useBiller() {
  const { service } = useParams()
  const { accounts, update } = useBooking()
  const biller = billers.find((item) => item.slug === service)
  if (!biller) return null
  return {
    ...biller,
    account: accounts[biller.slug] ?? biller.account,
    kind: biller.recharge ? 'recharge' : 'bill',
    setAccount: (value: string) => update({ accounts: { ...accounts, [biller.slug]: value } }),
  }
}

export type ActiveBiller = NonNullable<ReturnType<typeof useBiller>>
