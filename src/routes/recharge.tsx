import { Route } from 'react-router-dom'
import RequireAuth from '../components/layout/RequireAuth'
import BillersPage from '../pages/bills/BillersPage'
import ComplaintsPage from '../pages/bills/ComplaintsPage'
import PayPage from '../pages/bills/PayPage'
import ReceiptPage from '../pages/bills/ReceiptPage'
import TransactionsPage from '../pages/bills/TransactionsPage'
import HubPage from '../pages/recharge/HubPage'
import MobileDetailsPage from '../pages/recharge/MobileDetailsPage'
import MobilePaymentPage from '../pages/recharge/MobilePaymentPage'
import MobileProviderPage from '../pages/recharge/MobileProviderPage'
import MobileReviewPage from '../pages/recharge/MobileReviewPage'
import MobileStatusPage from '../pages/recharge/MobileStatusPage'
import PlansPage from '../pages/recharge/PlansPage'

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
    <Route path="bills" element={<RequireAuth />}>
      <Route path="receipt/:id" element={<ReceiptPage />} />
      <Route path="transactions" element={<TransactionsPage />} />
      <Route path="complaints" element={<ComplaintsPage />} />
    </Route>
    <Route path=":service" element={<BillersPage />} />
    <Route path=":service/:billerId" element={<PayPage />} />
  </Route>
)
