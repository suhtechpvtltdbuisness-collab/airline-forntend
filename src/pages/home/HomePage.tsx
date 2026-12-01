import Benefits from './Benefits'
import Destinations from './Destinations'
import Faqs from './Faqs'
import Hero from './Hero'
import Offers from './Offers'
import PopularRoutes from './PopularRoutes'
import QuickBills from './QuickBills'
import SearchPanel from './SearchPanel'
import SupportBanner from './SupportBanner'
import Testimonials from './Testimonials'

export default function HomePage() {
  return (
    <>
      <div className="overflow-hidden bg-navy">
        <Hero />
        <div className="relative mx-auto max-w-[90rem] px-4 lg:px-18">
          <SearchPanel />
          <QuickBills />
        </div>
      </div>
      <Destinations />
      <SupportBanner />
      <Benefits />
      <Offers />
      <PopularRoutes />
      <Testimonials />
      <Faqs />
    </>
  )
}
