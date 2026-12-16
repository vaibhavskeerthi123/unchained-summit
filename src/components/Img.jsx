import { useEffect, useState } from 'react'

/** Local copies made by `npm run assets` win over the live URL. */
let manifest
const loadManifest = () => (manifest ??= fetch('brand/manifest.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({})))

/** Renders nothing until the picture has really loaded, so a missing file never shows as broken. */
export default function Img({ src, live = true, children = null, alt = '', ...rest }) {
  const [ok, setOk] = useState('')
  useEffect(() => {
    let on = true
    loadManifest().then((m) => {
      const url = m[src] || (live ? src : null)
      if (!url) return
      const i = new Image()
      i.onload = () => on && i.naturalWidth && setOk(url)
      i.src = url
    })
    return () => { on = false }
  }, [src, live])
  return ok ? <img src={ok} alt={alt} {...rest} /> : children
}
