import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

export default function Logo({ className = 'w-48 sm:w-64' }: { className?: string }) {
  return (
    <Link to="/" className="block shrink-0">
      <img src={logo} alt="Two2Pay Private Limited" width={256} height={64} className={className} />
    </Link>
  )
}
