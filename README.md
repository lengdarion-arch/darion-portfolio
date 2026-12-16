# Darion Leng — Creative Office Portfolio

An interactive creative portfolio in an illustrated mid-century office. The six departments and the optional Impatient Mode directory share a single data source for project pages.

## Run locally

```bash
npm install
npm run dev
npm run build
```

Deploy to Vercel with the Vite framework, `npm run build`, and output directory `dist`.

## Where to edit

- `src/data/projects.js`: projects, tier, categories, key points, contributions and media
- `src/rooms/OfficeWorld.jsx`: main office and departmental environments (SVG perspective)
- `src/components/ProjectPage.jsx`: shared case study and galleries
- `src/components/Directory.jsx`: Impatient Mode quick navigation
- `src/styles/site.css`: visual language, transitions and responsiveness
- `public/media/`: place original images/videos in named project subfolders

In `projects.js`, add media entries like:

```js
{type:'image',src:'/media/moving-in-melaka/jonker-street.jpg',alt:'Jonker Street shopfronts',caption:'Jonker Street'}
{type:'video',src:'/media/moving-in-melaka/film-01.mp4',poster:'/media/moving-in-melaka/film-01.jpg',caption:'Travel video one'}
```

Image galleries have manual carousels; videos use native controls, no autoplay. The UI exposes honest placeholders if media has not been uploaded. Never invent metrics, client endorsements or deliverables. Label conceptual academic campaigns accurately.

## Approved experience

- Black PORTFOLIO light-switch cover slides up to reveal teal/walnut creative studio.
- Interactive main-office objects navigate to departments; pull-cord activates Impatient Mode.
- Digital Experiences & Storytelling: Space Age penthouse. Photography: hanging prints/red darkroom. Advertising: warm sunset boardroom/blimps. Research: teal cubicles, tier 1 in front, Adidas black folder, vintage CRTs. Graphic: print/design studio. Video: four vintage screens.
- Distinct rooms but unified mid-century illustration, perspective, shadows, frames and interaction logic.
- Tier 1 prominence; no duplicated projects. A project has separate discipline sections and a single permanent URL state.
- Real image carousel and video selectors once supplied; do not disguise illustrative artwork as final project media.

## Development status

This is an initial maintainable integration. Artwork is original illustrative SVG code but does **not** yet reproduce every pixel of previously approved individual previews. Real project imagery, videos, CV and music have not yet been integrated. Responsive/layout and full browser QA remain ongoing.