import { Route } from 'react-router-dom'
import BillDetailsPage from '../pages/recharge/BillDetailsPage'
import BillerRoute from '../pages/recharge/BillerRoute'
import BillPage from '../pages/recharge/BillPage'
import BillPaidPage from '../pages/recharge/BillPaidPage'
import BillPaymentPage from '../pages/recharge/BillPaymentPage'
import BillProviderPage from '../pages/recharge/BillProviderPage'
import BillReviewPage from '../pages/recharge/BillReviewPage'
import HubPage from '../pages/recharge/HubPage'
import MobileDetailsPage from '../pages/recharge/MobileDetailsPage'
import MobilePaymentPage from '../pages/recharge/MobilePaymentPage'
import MobileProviderPage from '../pages/recharge/MobileProviderPage'
import MobileReviewPage from '../pages/recharge/MobileReviewPage'
import MobileStatusPage from '../pages/recharge/MobileStatusPage'
import PlansPage from '../pages/recharge/PlansPage'

const billSteps = [
  ['', BillProviderPage], ['details', BillDetailsPage], ['bill', BillPage],
  ['review', BillReviewPage], ['payment', BillPaymentPage], ['paid', BillPaidPage],
] as const

export const rechargeRoutes = (
  <Route path="recharge">
    <Route index element={<HubPage />} />
    <Route path="mobile">
      <Route index element={<MobileProviderPage />} />
      <Route path="details" element={<MobileDetailsPage />} />
      <Route path="plans" element={<PlansPage />} />
      <Route path="review" element={<MobileReviewPage />} />
      <Route path="payment" element={<MobilePaymentPage />} />
      {(['success', 'failed', 'pending', 'confirmed'] as const).map((status) => (
        <Route key={status} path={status} element={<MobileStatusPage status={status} />} />
      ))}
    </Route>
    {billSteps.map(([step, page]) => (
      <Route key={step} path={`:service/${step}`} element={<BillerRoute page={page} />} />
    ))}
  </Route>
)
