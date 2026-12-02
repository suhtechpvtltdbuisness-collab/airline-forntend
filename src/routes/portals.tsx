import { Navigate, Route } from 'react-router-dom'
import { AdminForgotPassword, AdminLogin, AdminResetPassword } from '../pages/admin/AdminAuthPages'
import { AdminLayout, AdminRoot } from '../pages/admin/AdminShell'
import Admins from '../pages/admin/Admins'
import Customers from '../pages/admin/Customers'
import Dashboard from '../pages/admin/Dashboard'
import Inquiries from '../pages/admin/Inquiries'
import Partners from '../pages/admin/Partners'
import Roles from '../pages/admin/Roles'
import { PartnerForgot, PartnerHome, PartnerLogin, PartnerReset, PartnerRoot, PartnerSignup, PartnerStatus } from '../pages/partner/PartnerPages'

/** Admin console: its own layout, outside the public site chrome. */
export const adminRoutes = (
  <Route path="admin" element={<AdminRoot />}>
    <Route path="login" element={<AdminLogin />} />
    <Route path="forgot-password" element={<AdminForgotPassword />} />
    <Route path="reset-password" element={<AdminResetPassword />} />
    <Route element={<AdminLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="customers" element={<Customers />} />
      <Route path="inquiries" element={<Inquiries />} />
      <Route path="partners" element={<Partners />} />
      <Route path="admins" element={<Admins />} />
      <Route path="roles" element={<Roles />} />
    </Route>
    <Route path="*" element={<Navigate to="/admin" replace />} />
  </Route>
)

/** Partner (B2B) portal, inside the public site chrome. */
export const partnerRoutes = (
  <Route path="partner" element={<PartnerRoot />}>
    <Route index element={<PartnerHome />} />
    <Route path="login" element={<PartnerLogin />} />
    <Route path="forgot-password" element={<PartnerForgot />} />
    <Route path="reset-password" element={<PartnerReset />} />
    <Route path="signup" element={<PartnerSignup />} />
    <Route path="status" element={<PartnerStatus />} />
  </Route>
)
