import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger, openAtTop, startSmoothScroll } from './lib/motion'
import Nav from './components/Nav'
import PassChooser from './components/PassChooser'
import Film from './sections/Film'
import About from './sections/About'
import Events from './sections/Events'
import Speakers from './sections/Speakers'
import Audience from './sections/Audience'
import Partners from './sections/Partners'
import Experience from './sections/Experience'
import { Footer, Passes } from './sections/Closing'

export default function App() {
  const [passes, setPasses] = useState(false)
  const open = useCallback(() => setPasses(true), []), close = useCallback(() => setPasses(false), [])
  useEffect(() => {
    openAtTop()
    const stop = startSmoothScroll()
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return stop
  }, [])
  return (
    <>
      <Nav onPass={open} />
      <main>
        <Film onPass={open} />
        <Speakers />
        <Partners />
        <About />
        <Events />
        <Audience />
        <Experience />
        <Passes />
      </main>
      <Footer />
      <PassChooser open={passes} onClose={close} />
    </>
  )
}
