import { Navigate, Route } from 'react-router-dom'
import RequireAuth from '../components/layout/RequireAuth'
import BillersPage from '../pages/bills/BillersPage'
import ComplaintTrackPage from '../pages/bills/ComplaintTrackPage'
import ComplaintsPage from '../pages/bills/ComplaintsPage'
import PayPage from '../pages/bills/PayPage'
import ReceiptPage from '../pages/bills/ReceiptPage'
import TransactionsPage from '../pages/bills/TransactionsPage'
import HubPage from '../pages/recharge/HubPage'

export const rechargeRoutes = (
  <Route path="recharge">
    <Route index element={<HubPage />} />
    {/* Mobile recharge is a Bharat Connect category; older links still land here. */}
    <Route path="mobile/*" element={<Navigate to="/recharge/mobile-prepaid" replace />} />
    <Route path="bills" element={<RequireAuth />}>
      <Route path="receipt/:id" element={<ReceiptPage />} />
      <Route path="transactions" element={<TransactionsPage />} />
      <Route path="complaints" element={<ComplaintsPage />} />
      <Route path="complaints/track" element={<ComplaintTrackPage />} />
    </Route>
    <Route path=":service" element={<BillersPage />} />
    <Route path=":service/:billerId" element={<PayPage />} />
  </Route>
)
