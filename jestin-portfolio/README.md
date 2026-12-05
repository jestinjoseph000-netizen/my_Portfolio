# Jestin P. Joseph — Portfolio (React + Vite)

A white, recruiter-friendly developer portfolio with a living neural-network background,
3D rotating project ring, auto-stacking certificate deck, tap-to-read cards and
scroll-triggered transitions.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the build locally
```

Requires Node 18+.

## Make it yours (no component edits needed)

Everything you'll want to change is in **`src/data/content.js`**:

| What | Where |
| --- | --- |
| Name, email, LinkedIn, GitHub, resume path | `profile` |
| Hero photo, its crop position, and the About portrait (4:5) | `profile.heroPhoto`, `profile.heroPhotoPosition`, `profile.aboutPhoto` |
| About text, quick facts and stats | `about` |
| "What I do" cards | `services` |
| Skills, logos and card colours | `skills` |
| Projects (rotating ring) | `projects` |
| Experience and education timeline | `journey` |
| Certificates (stacking deck) | `certs` |
| Contact details | `contact` |

**Resume:** put `resume.pdf` in `public/` and the Resume button downloads it.

**Hero code window:** edit the `SNIPS` array at the top of `src/components/CodeWindow.jsx` to type your own code.

**Images:** drop files into `public/images/` and reference them as `'/images/me.jpg'`.
While a value is `null`, the dashed placeholder is shown.

**Logos:** `src/components/LogoSprite.jsx` holds the inline SVG logos. To add one,
add a `<symbol id="i-yourname">` and use `logo: 'yourname'` in `content.js`.

## How the pieces work

| File | Purpose |
| --- | --- |
| `components/NeuralBackground.jsx` | Glowing, connected node mesh that lights up around the pointer, fades into a trail and fires signals |
| `components/CodeWindow.jsx` | Live typing code editor in the hero |
| `components/Reveal.jsx` | Scroll-triggered entrances (`up`, `left`, `right`, `zoom`, `wipe`, shuffle) |
| `components/Projects.jsx` | 3D ring that auto-rotates, with arrow controls |
| `components/Certificates.jsx` | Deck where the top card flies off and drops to the back |
| `components/LightboxContext.jsx` + `Lightbox.jsx` | Tap a card → it lifts out and stays readable. Tap outside, Back, Esc or the phone back button returns it to the stack |
| `src/index.css` | All styling and animation; colours are CSS variables at the top |

Animations respect `prefers-reduced-motion`.

## Deploy (Netlify)

Build command `npm run build`, publish directory `dist`.
Or drag the `dist` folder into Netlify Drop after building.
