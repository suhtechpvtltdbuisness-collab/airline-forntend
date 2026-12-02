import { Eye, EyeOff } from 'lucide-react'
import { useState, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { icon: ReactNode; prefix?: string; ref?: Ref<HTMLInputElement> }

/** Pill input with a leading icon; password fields get a show/hide toggle. */
export function AuthField({ icon, prefix, type, className, ...props }: FieldProps) {
  const [shown, setShown] = useState(false)
  const isPassword = type === 'password'
  return (
    <label className={cn('flex h-14 items-center gap-3.5 rounded-full border border-[#d3dcf5] bg-[#f4f7ff] px-5 text-navy focus-within:border-navy', className)}>
      <span className="flex size-5 shrink-0 items-center justify-center [&>svg]:size-5">{icon}</span>
      {prefix && <span className="text-base font-semibold text-navy">{prefix}</span>}
      <input
        type={isPassword && shown ? 'text' : type}
        aria-label={props.placeholder}
        className="min-w-0 flex-1 bg-transparent text-base font-medium text-ink outline-none placeholder:text-[#3d4f82]"
        {...props}
      />
      {isPassword && (
        <button type="button" aria-label={shown ? 'Hide password' : 'Show password'} onClick={() => setShown(!shown)} className="text-navy">
          {shown ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
        </button>
      )}
    </label>
  )
}

const buttonStyles = {
  primary: 'bg-sun text-ink shadow-[0_0.25rem_0.75rem_rgb(255_201_40/0.35)] hover:brightness-95',
  outline: 'border border-[#d9e2f7] bg-white text-navy hover:bg-[#f3f6ff]',
}

interface ButtonProps {
  variant?: keyof typeof buttonStyles
  to?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
  children: ReactNode
}

export function AuthButton({ variant = 'primary', to, type = 'button', disabled, onClick, children }: ButtonProps) {
  const classes = cn('flex h-14 w-full items-center justify-center gap-2 rounded-full px-4 text-base font-bold transition', buttonStyles[variant])
  return to ? <Link to={to} className={classes}>{children}</Link> : <button type={type} disabled={disabled} onClick={onClick} className={cn(classes, 'disabled:opacity-60')}>{children}</button>
}

export function AuthTabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: string; icon: ReactNode }[]; value: T; onChange: (id: T) => void }) {
  return (
    <div role="tablist" className="grid grid-cols-2 gap-1 rounded-full border border-[#d3dcf5] bg-[#f4f7ff] p-1.5">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={value === tab.id}
          onClick={() => onChange(tab.id)}
          className={cn('flex h-12 items-center justify-center gap-2.5 rounded-full px-2 text-xs font-semibold transition sm:text-[0.9375rem]', value === tab.id ? 'bg-navy text-white' : 'text-navy')}
        >
          <span className="[&>svg]:size-5">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export function Divider() {
  return (
    <div className="flex items-center gap-3 text-xs font-semibold text-ink">
      <span className="h-px flex-1 bg-line" /> OR <span className="h-px flex-1 bg-line" />
    </div>
  )
}

export function GoogleButton() {
  return (
    <button type="button" className="flex h-14 w-full items-center justify-center gap-3 rounded-full border border-[#d3dcf5] bg-white text-base font-bold text-navy transition hover:bg-[#f3f6ff]">
      <svg viewBox="0 0 48 48" className="size-6" aria-hidden>
        <path fill="#EA4335" d="M24 9.5c3.5 0 6.600 1.200 9.100 3.600l6.800-6.800C35.800 2.400 30.300 0 24 0 14.600 0 6.500 5.400 2.600 13.200l7.900 6.100C12.400 13.600 17.700 9.500 24 9.500Z" />
        <path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.300 5.500-4.800 7.200l7.500 5.800c4.400-4.100 7.100-10.100 7.100-17.500Z" />
        <path fill="#FBBC05" d="M10.500 28.700A14.500 14.500 0 0 1 9.500 24c0-1.600.3-3.200.9-4.700l-7.900-6.100A24 24 0 0 0 0 24c0 3.900.9 7.500 2.600 10.800l7.900-6.100Z" />
        <path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.800 2.300-8.400 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48Z" />
      </svg>
      Continue with Google
    </button>
  )
}
