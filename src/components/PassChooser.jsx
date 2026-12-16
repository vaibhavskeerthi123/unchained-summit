import { useEffect, useRef } from 'react'
import { EVENTS } from '../content'
import { holdScroll } from '../lib/motion'

export default function PassChooser({ open, onClose }) {
  const ref = useRef()
  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal(); if (!open && d.open) d.close()
    holdScroll(open)
  }, [open])
  return (
    <dialog ref={ref} className="chooser" aria-labelledby="chooser-title" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="flex items-start justify-between gap-6 p-[clamp(1.25rem,4vw,2.25rem)]">
        <h2 id="chooser-title" className="head t-md">Which summit are you coming to?</h2>
        <button className="link shrink-0 border-0 bg-transparent text-base font-semibold text-night min-h-11" onClick={onClose}>Close</button>
      </div>
      {EVENTS.map((e) => (
        <a key={e.id} className="choice" href={e.tickets} target="_blank" rel="noopener">
          <span className="head text-[clamp(1.8rem,5vw,3rem)]">{e.city}</span>
          <span className="text-right font-semibold">Buy a pass</span>
          <span>{e.dates}<br />{e.venue}</span>
          <span className="text-right">From {e.price}<br />{e.until}</span>
        </a>
      ))}
    </dialog>
  )
}
