# Unchained Summit website

React, Vite, Tailwind CSS, GSAP ScrollTrigger and Lenis.

```
npm install
npm run assets   # optional: downloads the main partner logos into public/brand
npm run dev      # local preview
npm run build    # finished site in dist/
```

Node 20.19 or newer.

## Where things are

| To change | Edit |
| --- | --- |
| Any wording, price, date, speaker, partner or link | `src/content.js` |
| Colours and type | the `@theme` block at the top of `src/index.css` |
| Film captions and when they appear | the `show(...)` lines in `src/sections/Film.jsx` (0 is the first frame, 1 the last) |
| Film length in scroll | `.film { height: 940vh }` in `src/index.css` |
| The film itself | replace the frames in `public/film-2/d` (desktop, 442) and `public/film-2/m` (phone, 221) |
| Speaker portraits | `public/speakers` |
| City and closing pictures | `public/stills` |

## The film

`src/lib/frameEngine.js` draws WebP frames to a canvas. Scroll position picks the frame, so playing backwards is as smooth as forwards. It loads a rough version of the whole film first, then fills in the detail. People who ask their device for reduced motion get the closing scene without the long scroll.

To swap in a longer or sharper clip, export it as numbered frames and update the counts in `src/content.js` (`FILM`):

```
ffmpeg -i your-film.mp4 -vf "fps=24,scale=1920:-2" -start_number 0 -quality 78 public/film-2/d/%03d.webp
```

## Publishing

Connect this repository to Netlify. `netlify.toml` already holds the settings, and every push to `main` publishes a new version.

## Dates to watch

Super early prices end on 28 February 2027 (Dubai) and 26 March 2027 (Da Nang). Update `price` and `until` in `src/content.js` then.

Visitors' browsers keep film pictures for a week. If you replace them, rename the `film-2` folder too (here, in `src/sections/Film.jsx` and in `netlify.toml`).
