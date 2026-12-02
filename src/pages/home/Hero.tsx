import { useEffect, useState } from 'react'
import hero from '../../assets/hero.jpg'

const phrases = ['Travel better.', 'Fly smarter.', 'Recharge faster.', 'Pay easier.', 'Explore more.', 'Book in seconds.', 'Live lighter.']

/** Types each phrase out, holds it, deletes it, then moves to the next. */
function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(words[0].length)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = setInterval(() => { setIndex((i) => (i + 1) % words.length); setLength(Infinity) }, 2600)
      return () => clearInterval(id)
    }
    const word = words[index]
    let delay = deleting ? 40 : 85
    if (!deleting && length === word.length) delay = 2200
    if (deleting && length === 0) delay = 300
    const id = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true)
      else if (deleting && length === 0) { setDeleting(false); setIndex((index + 1) % words.length) }
      else setLength(length + (deleting ? -1 : 1))
    }, delay)
    return () => clearTimeout(id)
  }, [index, length, deleting, words])

  return words[index].slice(0, length)
}

export default function Hero() {
  const typed = useTypewriter(phrases)
  return (
    <div className="relative mx-auto h-[24.25rem] max-w-[90rem]">
      <img src={hero} alt="" className="absolute inset-x-0 top-0 h-[29rem] w-full object-cover object-right opacity-50 lg:object-fill lg:opacity-100" />
      <div className="relative px-4 pt-11 text-white lg:px-18">
        <h1 className="text-5xl/[1.3] font-bold md:text-[4rem]/[5.25rem]">
          Go further.<br /><span className="text-sun" aria-label="Travel better.">
            <span aria-hidden>{typed}</span>
            <span aria-hidden className="ml-1 inline-block h-[0.85em] w-[0.06em] translate-y-[0.1em] animate-pulse rounded-full bg-sun" />
          </span>
        </h1>
        <div className="mt-2 ml-1 h-1.5 w-40 rounded-full bg-sun" />
        <p className="mt-5 ml-1 max-w-[26.25rem] text-lg font-semibold md:text-xl/7">
          Book travel and take care of your bills and recharges — all in one place.
        </p>
      </div>
    </div>
  )
}
