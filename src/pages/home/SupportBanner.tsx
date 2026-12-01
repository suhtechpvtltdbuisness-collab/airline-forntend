import { Headphones } from 'lucide-react'
import Button from '../../components/ui/Button'

export default function SupportBanner() {
  return (
    <section id="support" className="mx-auto max-w-[90rem] px-4 lg:px-18">
      <div className="flex min-h-30 flex-col items-start gap-5 rounded-2xl bg-forest p-6 text-white md:flex-row md:items-center md:px-8">
        <Headphones strokeWidth={1.75} className="mr-6 size-14 shrink-0 text-sun" />
        <div className="flex-1">
          <h2 className="text-xl font-semibold">Need help with a booking or payment?</h2>
          <p className="mt-2">Our support team is ready to help you, anytime.</p>
        </div>
        <Button variant="sun" to="/help/contact" className="md:w-66">Contact Support →</Button>
      </div>
    </section>
  )
}
