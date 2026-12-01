import { faqs } from '../../data/home'
import Section from './Section'

export default function Faqs() {
  return (
    <Section id="faqs" title="A few things you might want to know" className="pt-12 pb-15">
      <dl className="mt-6 space-y-3">
        {faqs.map(([question, answer]) => (
          <div key={question} className="min-h-23 rounded-xl bg-soft px-6 py-4">
            <dt className="text-sm font-semibold text-navy">{question}</dt>
            <dd className="mt-3 text-muted">{answer}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
