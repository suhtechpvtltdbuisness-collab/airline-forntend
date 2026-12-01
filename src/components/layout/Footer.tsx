import { Link } from 'react-router-dom'
import { footerColumns } from '../../data/site'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="rounded-xl bg-navy text-white">
      <div className="mx-auto max-w-[90rem] px-6 py-10 lg:px-16">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-[34.5rem_16rem_16rem_1fr] lg:gap-0">
          <div className="col-span-full lg:col-span-1">
            <Logo />
            <p className="mt-4 text-xl font-semibold">Travel better. Pay smarter.</p>
            <p className="mt-3">Your travel & utility companion, all in one place.</p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title} className="pt-2">
              <h3 className="text-sm font-semibold">{column.title}</h3>
              <ul className="mt-4 space-y-4 text-xs/6 font-medium">
                {column.links.map(({ label, to }) => (
                  <li key={label}><Link to={to}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-19 flex flex-wrap justify-between gap-4 text-xs font-medium">
          <p>© 2026 Two2Pay Private Limited. All Rights Reserved.</p>
          <p className="lg:mr-[8.5625rem]">Instagram <span className="mx-2">·</span> Facebook <span className="mx-2">·</span> LinkedIn</p>
        </div>
      </div>
    </footer>
  )
}
