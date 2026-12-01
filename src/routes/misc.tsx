import { Route } from 'react-router-dom'
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage'
import LoginPage from '../pages/auth/LoginPage'
import OtpPage from '../pages/auth/OtpPage'
import ResetPasswordPage from '../pages/auth/ResetPasswordPage'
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
    <Route path="verify" element={<OtpPage key="mobile" title="Verify your mobile" />} />
    <Route path="verify-identity" element={<OtpPage key="identity" title="Verify your identity" />} />
    <Route path="forgot-password" element={<ForgotPasswordPage />} />
    <Route path="reset-password" element={<ResetPasswordPage />} />
  </>
)

export const supportRoutes = (
  <Route path="help">
    <Route index element={<HelpPage />} />
    <Route path="faqs" element={<FaqsPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="ticket" element={<TicketStatusPage />} />
    <Route path="ticket/new" element={<NewTicketPage />} />
    <Route path="ticket/open" element={<TicketOpenPage />} />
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
