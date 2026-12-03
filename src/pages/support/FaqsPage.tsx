import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { helpFaqs } from '../../data/support'
import { useFaqs } from '../../lib/content'
import SupportLayout from './SupportLayout'

export default function FaqsPage() {
  const query = useSearchParams()[0].get('q')?.toLowerCase() ?? ''
  const matches = useFaqs(helpFaqs).filter((faq) => faq.join(' ').toLowerCase().includes(query))

  return (
    <SupportLayout title="Help Center & FAQs" subtitle="Find answers before, during and after your journey.">
      {matches.map(([question, answer]) => (
        <Card key={question} title={question}><p className="leading-[1.375rem] text-muted">{answer}</p></Card>
      ))}
      {!matches.length && <p className="text-muted">No answers match your search.</p>}
      <Button to="/help/ticket/new">Raise a Support Ticket</Button>
    </SupportLayout>
  )
}
