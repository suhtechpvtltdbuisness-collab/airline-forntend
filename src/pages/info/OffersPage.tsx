import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { offerDetails } from '../../data/legal'
import SupportLayout from '../support/SupportLayout'

export default function OffersPage() {
  return (
    <SupportLayout title="Exclusive offers" subtitle="A little more value on travel and everyday payments.">
      {offerDetails.map(({ title, headline, code, to }) => (
        <Card lift key={code} title={title}>
          <p className="text-xl/7 font-semibold text-navy">{headline}</p>
          <p className="my-4 text-sm font-semibold text-brand">Use code {code} · Sample promotion</p>
          <p className="mb-4 text-muted">Eligibility, minimum order value, validity and exclusions must be approved by the business before publication.</p>
          <Button variant="outline" to={to}>Explore Offer</Button>
        </Card>
      ))}
    </SupportLayout>
  )
}
