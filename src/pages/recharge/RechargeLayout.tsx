import type { ReactNode } from 'react'
import PageLayout from '../../components/layout/PageLayout'
import Card from '../../components/ui/Card'
import SupportCard from '../../components/ui/SupportCard'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Recharge & Bills', to: '/recharge' }]

const sidebar = (
  <>
    <Card title="Everyday payments, simplified">
      <p className="text-xl/7 font-semibold text-navy">Choose your service. Review your details. Pay securely.</p>
      <p className="mt-4 leading-[1.375rem] text-muted">
        Check the consumer ID or mobile number carefully. Payments may not be reversible once processed by the provider.
      </p>
    </Card>
    <SupportCard title="Need payment help?" text="Track a transaction in Payment History or raise a ticket with its reference number." note="Never share your UPI PIN or banking OTP." />
  </>
)

export default function RechargeLayout(props: { title: string; subtitle: string; children: ReactNode }) {
  return <PageLayout {...props} crumbs={crumbs} sidebar={sidebar} />
}
