# Amar.dev portfolio

React, TypeScript, Vite, Tailwind CSS and Lucide icons.

## Run it

Double-click `start.bat`, or:

```
npm install
npm run dev
```

## Edit it

All text and links are in `src/data/site.ts`.

- **Profile links:** `links`. An empty one is hidden from the page.
- **Contact:** `contact` holds the email and WhatsApp number. The form opens either one with the visitor's message filled in, so no backend is needed.
- **Projects:** `live` and `github` are optional. Every card also has "Ask for a walkthrough", which preselects that project in the contact form.
- **Project pictures:** `public/images/projects/<project id>.webp` (1920x1080) and `<project id>-960.webp` (960x540). Set the description in `preview`; `mockup: true` adds a sample-data note to the enlarged view.
- **Your photo:** save a square headshot as `public/images/profile.jpg` and rebuild. Until then the page shows your initials.
- **Search:** the hero search and the Ctrl/⌘ K dialog read the same project list, so new projects appear there too.
- **Colours:** the page uses Tailwind's `zinc`, `emerald` and `cyan`. Shared styles are in `src/index.css`.

## Publish it

`npm run build` writes the finished site to `dist/`. On Vercel, use framework Vite, build command `npm run build` and output directory `dist`.
