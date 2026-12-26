se

# Dnyanu Portfolio

[Visit Dnyaneshwar Bhajantri’s portfolio](https://dnyaneshwar-portfolio.vercel.app/)

![Portfolio preview with a chrome trefoil and the Dnyanu wordmark](public/portfolio.jpg)

A single-page React 19 and Vite portfolio with engineering case studies, a timeline, a technical stack, credentials and a contact form. The original section IDs still work for direct links.

## Run locally

Use Node.js 22.18 or newer and npm. Install the locked dependencies and start Vite.

```sh
npm ci
npm run dev
```

Both `npm run dev` and `npm run preview` serve `/api/contact` using the same email handler as Vercel. Configure the three mail settings below in `.env` and restart the local server after changing them. Submitting the form sends a real email to `EMAIL_TO`. The visible email link uses `VITE_MY_EMAIL` independently.

## Verify changes

| Command | What it checks |
| --- | --- |
| `npm run lint` | ESLint checks on the application and API |
| `npm test` | Production build, browser interactions at three viewport sizes, and the local contact API with mocked Resend delivery |
| `npm run build` | Creates deployable static files in `dist/` |
| `npm run preview` | Serves the latest production build and the local contact endpoint |

Browser tests use Playwright Core and an installed copy of Chrome. Set `BROWSER_CHANNEL=msedge` to use Edge. Tests intercept outbound mail and require no real credentials.

For a manual motion check, try scrolling from the hero into Work, pausing the sculpture, opening a case study and returning with Escape. Enable reduced motion in the OS to verify that the static sculpture, navigation and project content remain available.

## Editing the portfolio

- **Projects** live in `src/data/ProjectList.js`. Use the `featured` list for case studies and `archive` for shorter entries. Omit `live` when a project has no working demo. The APIShield illustration depicts its architecture. Peer Review and BloodLens use application screenshots.
- **Personal details** are in `src/data/` and `src/section/`. The résumé and certificate previews live in `public/`.
- **Typography and color** are defined in `src/index.css`. The site uses local Anton and Inter fonts, Tailwind Preflight and section stylesheets.
- **Motion** starts with a CSS entrance. GSAP and ScrollTrigger load for visitors who allow motion. Desktop wheel scrolling uses Lenis. Native links handle section navigation and history.
- **3D** uses Three.js geometry and a WebGL2 shader. Static WebP renders cover small screens, reduced motion, data saving and unavailable WebGL. If the sculpture changes, refresh the static renders and social preview too.

## Vercel configuration

The static frontend and `api/contact.js` deploy together. Set environment variables in Vercel or in a local, ignored `.env` file.

| Variable | Purpose |
| --- | --- |
| `VITE_GITHUB_URL`, `VITE_LINKEDIN_URL`, `VITE_MY_EMAIL` | Optional overrides for public profile and email links |
| `VITE_PHONE_NO` | Optional WhatsApp link using country code and digits only |
| `RESEND_API_KEY` | Server-only Resend credential |
| `EMAIL_FROM` | Sender address accepted by Resend |
| `EMAIL_TO` | Mailbox receiving portfolio messages |

Keep secrets out of `VITE_` variables. If the public domain changes, update the canonical and social URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
