# praneethm.dev

Personal portfolio of **Praneeth M** — a single-page React site listing projects, experience, and skills.

Live: [praneethm.dev](https://praneethm.dev)

## Stack

- React 17 + Create React App (`react-scripts` 5)
- Plain CSS with per-component stylesheets and CSS custom properties
- Material-UI v4 icons; skill logos pulled from [Simple Icons CDN](https://cdn.simpleicons.org)
- Space Grotesk / Inter via Google Fonts
- `@vercel/analytics` for page analytics
- Deployed on Vercel

## Sections

| Section | Component | Notes |
| --- | --- | --- |
| Hero | `Hero` | Statement headline, summary, two buttons, portrait, and the tech-stack chip row |
| Projects | `Projects`, `ProjectContainer` | The first project renders as a full-width featured card; the rest sit in a 3-column grid with preview images |
| Experience | `Experience` | Timeline grouped by Work / Education; entries with bullet points expand on click |
| About / Highlights / Contact | `Closing` | Closing three-column row: short bio, achievements and certifications, and the contact block |

## Behavior worth knowing

- `Hero` and `Header` load eagerly; `Projects`, `Experience`, and `Closing` are lazy-loaded via `React.lazy` + `Suspense`.
- The navbar highlights the active link with an `IntersectionObserver` over elements marked `data-nav`.
- **Theme switching is intentionally disabled.** `src/contexts/theme.js` hard-pins `themeName` to `light` and `toggleTheme` is a no-op. The `.dark` palette still lives in `src/App.css`.
- `ScrollToTop` appears past 500px of scroll.
- `vercel.json` rewrites every route to `/index.html` for SPA routing.

## Setup

Node version is pinned in `.node-version` (v16.7.0) — use `nvm use` or `fnm use`.

```shell
yarn
yarn start
```

Build scripts pass `--openssl-legacy-provider`, which is what keeps this working on newer Node despite the old `react-scripts`/webpack combination.

## Editing content

Nearly all copy lives in `src/portfolio.js`:

- `header`: the site mark and homepage link
- `about`: name, `headline` (two lines), `summary`, `bio` (closing row), social links
- `projects`: name, description, `stack[]`, `image`, optional `sourceCode` and `livePreview`. The first entry is the featured card.
- `skills` and `skillIcons`: the hero chip row. `skillIcons` maps a skill to its [Simple Icons](https://simpleicons.org) slug; a skill with no entry renders without a logo.
- `experience`: array of `{ category, items[] }`; each item takes `title`, `subtitle`, `meta`, and `details[]`.
- `highlights`: achievements and certifications for the closing row; optional `link` (certificate verification).
- `contact`: email

Project preview images live in `src/assets/projects/` (1600x1000 WebP). Profile photo: `src/assets/image.jpg`. Page title and meta description: `public/index.html`.

## Deployment

Vercel builds from `main` and serves `praneethm.dev`; pushing to `main` deploys.

The `deploy` script (`gh-pages -d build`) and the `gh-pages` dependency are unused leftovers — there is no `homepage` field in `package.json` anymore.

## Scripts

```shell
yarn start     # dev server
yarn build     # production build
yarn lint      # eslint (airbnb + prettier)
yarn format    # prettier --write
```

## License

[MIT](LICENSE)
