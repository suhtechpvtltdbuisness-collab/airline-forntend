import type { FormEvent } from 'react'

/** Reads a submitted form into a plain object keyed by input name. */
export function formValues<T>(event: FormEvent<HTMLFormElement>): T {
  event.preventDefault()
  return Object.fromEntries(new FormData(event.currentTarget)) as T
}
