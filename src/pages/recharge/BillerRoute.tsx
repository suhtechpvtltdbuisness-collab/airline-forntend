import type { ComponentType } from 'react'
import { Navigate } from 'react-router-dom'
import { useBiller, type ActiveBiller } from './useBiller'

/** Resolves the :service URL segment, redirecting unknown services to the hub. */
export default function BillerRoute({ page: Page }: { page: ComponentType<{ biller: ActiveBiller }> }) {
  const biller = useBiller()
  return biller ? <Page key={biller.slug} biller={biller} /> : <Navigate to="/recharge" replace />
}
