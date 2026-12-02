import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

export default function Logo({ className = 'h-16 w-auto sm:h-20' }: { className?: string }) {
  return (
    <Link to="/" className="block shrink-0">
      <img src={logo} alt="Two2Pay Private Limited" width={800} height={461} className={className} />
    </Link>
  )
}
