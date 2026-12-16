import { useEffect, useRef } from 'react'
import { gsap, reduced } from '../lib/motion'

/** Section headline: each line slides up from behind its own edge, once. */
export default function Headline({ as: Tag = 'h2', lines, className = '' }) {
  const ref = useRef()
  useEffect(() => {
    if (reduced) return
    const t = gsap.from(ref.current.querySelectorAll('.rise > span'), { yPercent: 112, duration: 1.2, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: ref.current, start: 'top 84%' } })
    return () => { t.scrollTrigger?.kill(); t.revert() }
  }, [])
  return <Tag ref={ref} className={`head ${className}`}>{lines.map((l) => <span className="rise" key={l}><span>{l} </span></span>)}</Tag>
}
