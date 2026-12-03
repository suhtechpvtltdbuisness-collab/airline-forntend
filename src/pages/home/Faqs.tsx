import { Plus } from 'lucide-react'
import { useFaqs } from '../../lib/content'
import Section from './Section'

export default function Faqs() {
  const faqs = useFaqs()
  return (
    <Section id="faqs" title="A few things you might want to know" className="pt-12 pb-15">
      <div className="mt-6 space-y-4">
        {faqs.map(([question, answer], index) => (
          // A shared name keeps only one answer open at a time.
          <details key={question} name="home-faq" open={index === 0} className="faq">
            <summary className="flex cursor-pointer list-none items-center gap-4 p-4 [&::-webkit-details-marker]:hidden">
              <span aria-hidden className="faq-number grid size-11 shrink-0 place-items-center rounded-xl text-sm font-bold">{String(index + 1).padStart(2, '0')}</span>
              <span className="flex-1 text-base font-semibold text-navy">{question}</span>
              <span aria-hidden className="faq-toggle grid size-9 shrink-0 place-items-center rounded-full"><Plus className="size-5" /></span>
            </summary>
            <p className="pr-4 pb-5 pl-19 text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
