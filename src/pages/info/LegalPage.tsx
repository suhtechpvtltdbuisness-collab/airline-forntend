import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { legalPages } from '../../data/legal'
import SupportLayout from '../support/SupportLayout'

export default function LegalPage({ page }: { page: keyof typeof legalPages }) {
  const { title, text } = legalPages[page]
  return (
    <SupportLayout title={title} subtitle="Customer information · Draft content for business and legal approval">
      <Card title={title}>
        <p className="text-muted">{text}</p>
        <p className="my-4 text-xs font-medium text-brand">Draft for design demonstration only. Legal terms and regulatory disclosures require business approval before launch.</p>
        <Button variant="outline" to="/help/contact">Contact Support</Button>
      </Card>
    </SupportLayout>
  )
}
