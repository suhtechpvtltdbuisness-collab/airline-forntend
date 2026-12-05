import type { FormEvent, InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement>

const personName = /^(name\d*|firstName|lastName|city|state)$/
const accountId = /^(account|consumerNumber|reference)$/

const digits = (value: string) => value.replace(/\D/g, '')

/** What may be typed into an input, decided by its type or name. Other inputs are left alone. */
function cleaner({ type, name = '', min, max }: Props): ((value: string) => string) | undefined {
  if (type === 'tel') return (value) => digits(value.replace(/^\s*\+91/, '')).slice(0, 10)
  if (type === 'number') {
    return (value) => {
      let next = digits(value)
      while (next && max !== undefined && Number(next) > Number(max)) next = next.slice(0, -1)
      return next && min !== undefined && Number(next) < Number(min) ? '' : next
    }
  }
  if (type === 'email') return (value) => value.replace(/\s/g, '')
  if (personName.test(name)) return (value) => value.replace(/[^\p{L}\p{M} .'-]/gu, '').replace(/^[^\p{L}]+/u, '')
  if (accountId.test(name)) return (value) => value.replace(/[^A-Za-z0-9/-]/g, '')
}

/** Input props that block invalid characters while typing and add matching submit checks. */
export function restrict(props: Props): Props {
  const clean = props.readOnly ? undefined : cleaner(props)
  if (!clean) return props
  const { type, name = '', onChange } = props
  return {
    ...(type === 'tel' && { inputMode: 'numeric', pattern: '[0-9]{10}', title: 'Enter a 10-digit mobile number' }),
    ...(type === 'email' && { pattern: '[^@\\s]+@[^@\\s]+\\.[A-Za-z]{2,}', title: 'Enter a valid email, like name@example.com' }),
    ...(personName.test(name) && { minLength: 2 }),
    ...props,
    // A number input accepts letters in some browsers and reports them as empty, so use a text input.
    ...(type === 'number' && { type: 'text', inputMode: 'numeric' }),
    onChange: (event: FormEvent<HTMLInputElement>) => {
      const input = event.currentTarget
      const next = clean(input.value)
      if (next !== input.value) input.value = next
      onChange?.(event as Parameters<NonNullable<Props['onChange']>>[0])
    },
  }
}
