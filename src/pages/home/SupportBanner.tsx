import { Headphones } from 'lucide-react'
import Button from '../../components/ui/Button'

export default function SupportBanner() {
  return (
    <section id="support" className="mx-auto max-w-[90rem] px-4 lg:px-18">
      <div className="support relative flex min-h-36 flex-col items-start gap-5 overflow-hidden rounded-3xl p-6 text-white md:flex-row md:items-center md:px-8">
        <span className="support-icon relative mr-4 grid size-20 shrink-0 place-items-center rounded-full">
          <Headphones strokeWidth={1.75} className="size-10 text-sun" />
        </span>
        <div className="relative flex-1">
          <h2 className="text-xl font-semibold md:text-2xl">Need help with a booking or payment?</h2>
          <p className="mt-2 text-white/85">Our support team is ready to help you, anytime.</p>
        </div>
        <Button variant="sun" to="/help/contact" className="support-button relative md:w-66">
          Contact Support <span aria-hidden className="support-arrow">→</span>
        </Button>
      </div>
    </section>
  )
}
