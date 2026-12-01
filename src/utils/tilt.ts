import type { PointerEvent } from 'react'

// Writes the cursor position (0 to 1) into CSS variables, so tilting never re-renders React.
export function track(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', String((event.clientX - left) / width))
  event.currentTarget.style.setProperty('--y', String((event.clientY - top) / height))
}

export function reset(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--x')
  event.currentTarget.style.removeProperty('--y')
}
