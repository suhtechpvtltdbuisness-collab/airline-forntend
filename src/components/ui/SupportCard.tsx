import Button from './Button'
import Card from './Card'

export default function SupportCard({ title, text, note }: { title: string; text: string; note?: string }) {
  return (
    <Card title={title}>
      <p className="mb-4 leading-[1.375rem] text-muted">{text}</p>
      <Button variant="outline" to="/help/contact">Contact Support</Button>
      {note && <p className="mt-4 text-xs font-medium text-brand">{note}</p>}
    </Card>
  )
}
