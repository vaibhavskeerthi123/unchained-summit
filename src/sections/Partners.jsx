import { PARTNERS, SPONSOR_URL } from '../content'
import Headline from '../components/Reveal'
import Img from '../components/Img'

export default function Partners() {
  return (
    <section id="partners" data-section className="band">
      <div className="shell text-center">
        <Headline className="t-lg" lines={['Look who has been', 'in the room.']} />
        <p className="mx-auto mt-6 max-w-[38rem] text-[1.1rem] text-mute">Companies represented at past editions of Unchained Summit.</p>
        <ul className="names mt-[clamp(2.5rem,5vw,4.5rem)] text-[clamp(1.7rem,3.6vw,3.6rem)]" aria-label="Companies represented">
          {PARTNERS.headline.map((p) => <li key={p.name}><Img src={p.logo} alt={p.name} live={false}>{p.name}</Img></li>)}
        </ul>
        <ul className="names mt-6 text-[clamp(1.05rem,1.6vw,1.5rem)] text-mute" style={{ rowGap: '.55em' }} aria-label="More companies represented">{PARTNERS.room.map((n) => <li key={n}>{n}</li>)}</ul>
        <div className="mt-[clamp(4rem,7vw,7rem)] grid gap-10 text-left lg:grid-cols-3 lg:gap-14">
          {[['Past sponsors', PARTNERS.sponsors], ['Media partners', PARTNERS.media], ['Associations and communities', PARTNERS.associations]].map(([t, l]) => (
            <div key={t}><h3 className="head t-md">{t}</h3><p className="mt-4 leading-[1.75] text-mute">{l.join(', ')}</p></div>
          ))}
        </div>
        <a className="btn line mt-12" href={SPONSOR_URL} target="_blank" rel="noopener">Become a sponsor</a>
      </div>
    </section>
  )
}
