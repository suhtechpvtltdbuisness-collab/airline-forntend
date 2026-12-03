import { Navigate, Route } from 'react-router-dom'
import RequireAuth from '../components/layout/RequireAuth'
import LoginPage from '../pages/auth/LoginPage'
import SignupPage from '../pages/auth/SignupPage'
import DestinationsPage from '../pages/info/DestinationsPage'
import LegalPage from '../pages/info/LegalPage'
import OffersPage from '../pages/info/OffersPage'
import ContactPage from '../pages/support/ContactPage'
import FaqsPage from '../pages/support/FaqsPage'
import HelpPage from '../pages/support/HelpPage'
import NewTicketPage from '../pages/support/NewTicketPage'
import TicketOpenPage from '../pages/support/TicketOpenPage'
import TicketStatusPage from '../pages/support/TicketStatusPage'

export const authRoutes = (
  <>
    <Route path="login" element={<LoginPage />} />
    <Route path="signup" element={<SignupPage />} />
    {/* Customers use mobile OTP only: there are no passwords to verify, forget or reset. */}
    {['verify', 'verify-identity', 'forgot-password', 'reset-password'].map((path) => <Route key={path} path={path} element={<Navigate to="/login" replace />} />)}
  </>
)

export const supportRoutes = (
  <Route path="help">
    <Route index element={<HelpPage />} />
    <Route path="faqs" element={<FaqsPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route element={<RequireAuth />}>
      <Route path="ticket" element={<TicketStatusPage />} />
      <Route path="ticket/new" element={<NewTicketPage />} />
      <Route path="ticket/open" element={<TicketOpenPage />} />
    </Route>
  </Route>
)

export const infoRoutes = (
  <>
    <Route path="destinations" element={<DestinationsPage />} />
    <Route path="offers" element={<OffersPage />} />
    <Route path="about" element={<LegalPage key="about" page="about" />} />
    <Route path="terms" element={<LegalPage key="terms" page="terms" />} />
    <Route path="privacy" element={<LegalPage key="privacy" page="privacy" />} />
    <Route path="refund-policy" element={<LegalPage key="refund" page="refund" />} />
  </>
)
