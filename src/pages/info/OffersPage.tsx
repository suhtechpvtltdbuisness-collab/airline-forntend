import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useOffers } from '../../lib/content'
import SupportLayout from '../support/SupportLayout'

export default function OffersPage() {
  const offers = useOffers()
  return (
    <SupportLayout title="Exclusive offers" subtitle="A little more value on travel and everyday payments.">
      {offers.map(({ tag, title, code, to }) => (
        <Card lift key={code} title={tag}>
          <p className="text-xl/7 font-semibold text-navy">{title}</p>
          <p className="my-4 text-sm font-semibold text-brand">Use code {code}</p>
          <p className="mb-4 text-muted">Eligibility and minimum order value are checked when the code is applied.</p>
          <Button variant="outline" to={to}>Explore Offer</Button>
        </Card>
      ))}
    </SupportLayout>
  )
}
