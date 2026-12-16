import { ArrowUp, ChevronRight, Plane } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { footerColumns } from '../../data/site'
import Logo from './Logo'

// Display only until the company's profile URLs are available. lucide has no brand glyphs, so they are drawn here.
const socials: { name: string; icon: ReactNode }[] = [
  { name: 'Instagram', icon: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1.3" /></> },
  { name: 'Facebook', icon: <path d="M14 8.5V7c0-.8.4-1.2 1.4-1.2H17V3h-2.6C11.8 3 10.5 4.5 10.5 6.8v1.7H8v3h2.5V21H14v-9.5h2.6l.4-3z" /> },
  { name: 'LinkedIn', icon: <path d="M4 9h3.5v11H4zM5.75 3.5a2 2 0 110 4 2 2 0 010-4zM10 9h3.3v1.6c.5-.9 1.7-1.9 3.4-1.9 3 0 3.8 1.9 3.8 4.7V20H17v-5.9c0-1.4-.3-2.5-1.7-2.5-1.6 0-1.8 1.2-1.8 2.6V20H10z" /> },
]

export default function Footer() {
  return (
    <footer className="site-footer relative overflow-hidden rounded-t-3xl text-white">
      {/* Flight path along the top edge */}
      <div aria-hidden className="relative h-10">
        <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/15" />
        <Plane className="footer-plane absolute top-1/2 left-[8%] size-6 -translate-y-1/2 rotate-45 fill-sun text-sun" />
      </div>

      <div className="relative mx-auto max-w-[90rem] px-6 pt-6 pb-8 lg:px-16">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-[34.5rem_16rem_16rem_1fr] lg:gap-0">
          <div className="col-span-full lg:col-span-1">
            <Logo className="h-20 w-auto" />
            <p className="mt-4 text-xl font-semibold">Travel better. <span className="text-sun">Pay smarter.</span></p>
            <p className="mt-3 text-white/70">Your travel & utility companion, all in one place.</p>
            <address className="mt-4 max-w-sm text-sm leading-6 text-white/70 not-italic">
              <strong className="block text-white">TWOPAY PRIVATE LIMITED</strong>
              P. No. 1598, SY No. 341, Safdar Nagar, Moosapet, Balanagar, Hyderabad, Telangana – 500018
            </address>
            <p className="mt-2 text-sm leading-6 text-white/70">
              CIN: <span className="text-white">U63122TS2026PTC209303</span><br />
              GSTIN: <span className="text-white">36AAMCT6658G1ZS</span>
            </p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title} className="pt-2">
              <h3 className="text-sm font-semibold">{column.title}</h3>
              <span className="mt-2 block h-1 w-8 rounded-full bg-linear-to-r from-sun to-brand" />
              <ul className="mt-4 space-y-3 text-xs/6 font-medium">
                {column.links.map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className="group inline-flex items-center text-white/75 transition-all hover:translate-x-1 hover:text-sun focus-visible:text-sun motion-reduce:transition-none">
                      <ChevronRight className="size-4 w-0 opacity-0 transition-all group-hover:mr-1 group-hover:w-4 group-hover:opacity-100" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6 text-xs font-medium">
          <p className="text-white/70">© 2026 TwoPay Private Limited. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <ul className="flex gap-3">
              {socials.map(({ name, icon }) => (
                <li key={name} title={name} className="footer-social grid size-11 place-items-center rounded-xl">
                  <svg viewBox="0 0 24 24" fill="currentColor" role="img" aria-label={name} className="size-5">{icon}</svg>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
              className="footer-top grid size-11 place-items-center rounded-xl bg-sun text-ink">
              <ArrowUp className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <p aria-hidden className="footer-word pointer-events-none text-center font-black select-none">TwoPay</p>
    </footer>
  )
}
