# SUMUN ’27

A single pinned React experience for Silicon University Model United Nations, 29–30 January 2027. The hero uses Vite, Tailwind CSS 4, React, GSAP ScrollTrigger, @gsap/react and Lenis.

## Run locally

Use Node 22.12+ or Node 24. From this directory run:

```sh
npm ci
npm run dev
```

Build with `npm run build` and test that build with `npm run preview`. For static hosting, serve the contents of `dist/` from the domain root. Use a host with byte-range support for MP4 seeking.

## Add the two registration forms

Copy `.env.example` to `.env.local` and enter each complete form URL in the matching field:

```dotenv
VITE_SILICONITES_FORM_URL=
VITE_NON_SILICONITES_FORM_URL=
```

Restart Vite or rebuild after changes. These are public URL settings. No credentials are needed. The chooser opens configured forms in separate tabs. An unconfigured option stays disabled and reads “Link pending”. No participant data is collected by the site.

## Files

- `index.html` imports Google Fonts. The CSS also bundles Latin fallback files via Fontsource.
- `src/main.jsx` configures ReactLenis and listens for reduced-motion changes.
- `src/useJourney.js` owns the GSAP ticker, Lenis scroll listener, scrub controller and teardown. ScrollTrigger pins the stage for four viewport heights of travel. The video remains paused and seeks to one of 360 independent frames. Chapter text changes at 25%, 50% and 75%. The controls land on the four clear scenes at approximately 0, 5, 10 and 15 seconds.
- `src/App.jsx` composes the stage and manages dialog and curtain state.
- `src/Curtain.jsx` handles the opening sequence. Its counter shows animation progress. A poster fallback prevents a slow video request from blocking the page.
- `src/Chrome.jsx` contains the header and persistent controls. `src/Panel.jsx` contains the navigation drawer, dates, registration, committees and Secretariat. Update the team roster and agenda there as more details become available.
- `src/content.js` contains the four chapters, committee names and registration settings.
- `src/styles.css` contains Tailwind, theme tokens, the paper texture, hairline, vignette and responsive layouts.
- `public/` includes the supplied 15-second, silent, 1280×720, 24 fps H.264 master, the poster, three reduced-motion fallback stills, a globe-and-laurel emblem, grain tile and calendar entry.

## Media changes

The shipped video is unchanged, including its original transitions and small corner mark. For another frame rate update FRAME in src/useJourney.js. Replace the stills if the film changes. With reduced motion the app loads stills in place of the video, skips the curtain, and jumps directly to each chapter.
