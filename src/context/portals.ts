import { adminClient, partnerClient } from '../lib/api'
import { createSession } from './createSession'

export interface AdminUser { id: string; email: string; name: string; status: string; role: string; permissions: string[] }
export const { Provider: AdminProvider, useSession: useAdmin } = createSession<AdminUser, { email: string; password: string }>(adminClient, '/admin')

export type PartnerUser = Record<string, unknown> & { id?: string; username?: string; agencyName?: string }
export interface PartnerCredentials { username: string; password: string; rememberMe: boolean; captchaId: string; captchaAnswer: string }
export const { Provider: PartnerProvider, useSession: usePartner } = createSession<PartnerUser, PartnerCredentials>(partnerClient, '/b2b')

/** The super admin holds "*"; everyone else needs the exact permission. */
export const can = (user: AdminUser | null, permission: string) => Boolean(user && (user.permissions.includes('*') || user.permissions.includes(permission)))
