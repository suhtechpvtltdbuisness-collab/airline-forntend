import { Route } from 'react-router-dom'
import RequireAuth from '../components/layout/RequireAuth'
import BookingDetailsPage from '../pages/account/BookingDetailsPage'
import BookingsPage from '../pages/account/BookingsPage'
import CancelPage from '../pages/account/CancelPage'
import CancelReceivedPage from '../pages/account/CancelReceivedPage'
import OrderPage from '../pages/account/OrderPage'
import RefundsPage from '../pages/account/RefundsPage'
import DashboardPage from '../pages/account/DashboardPage'
import PassengersPage from '../pages/account/PassengersPage'
import PaymentHistoryPage from '../pages/account/PaymentHistoryPage'
import ProfilePage from '../pages/account/ProfilePage'
import RechargeHistoryPage from '../pages/account/RechargeHistoryPage'
import RefundPage from '../pages/account/RefundPage'
import TicketPage from '../pages/account/TicketPage'

export const accountRoutes = (
  <Route path="account" element={<RequireAuth />}>
    <Route index element={<DashboardPage />} />
    <Route path="profile" element={<ProfilePage />} />
    <Route path="passengers" element={<PassengersPage />} />
    <Route path="recharges" element={<RechargeHistoryPage />} />
    <Route path="payments" element={<PaymentHistoryPage />} />
    <Route path="bookings" element={<BookingsPage view="upcoming" />} />
    <Route path="bookings/completed" element={<BookingsPage view="completed" />} />
    <Route path="bookings/cancelled" element={<BookingsPage view="cancelled" />} />
    <Route path="bookings/flight" element={<BookingDetailsPage />} />
    <Route path="ticket" element={<TicketPage />} />
    <Route path="cancel" element={<CancelPage />} />
    <Route path="cancel/received" element={<CancelReceivedPage />} />
    <Route path="orders/:id" element={<OrderPage />} />
    <Route path="refund" element={<RefundsPage />} />
    <Route path="refund/completed" element={<RefundPage status="completed" />} />
  </Route>
)
