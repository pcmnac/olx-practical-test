# AGENTS.md

Solution to a 2019 React practical test: a paginated list of classified ads with a detail page, built on Redux and redux-observable with Semantic UI React (React 18, Vite 8). Data is a static JSON file. Details in [README.md](./README.md).

## Layout

- `src/api/` loads the JSON and returns a page or one ad.
- `src/ducks/item.js` actions, reducer and epics ("ducks"); `src/conf/redux-store.js` store wiring; `src/util/` epic helpers.
- `src/components/` `item-list` and `item-detail` (containers + `presenter.jsx` views), `item-box.jsx`.
- `public/ads.json` the sample "backend" (excluded from Prettier); `.env.example` documents `VITE_API_URL`.
- `.github/workflows/` CI (`ci.yml`) and CodeQL (`codeql.yml`); `.github/dependabot.yml`.
- `docs/adr/` decision records.

## Commands

- `npm ci` install.
- `npm run check` lint, format check, tests and build; this is what CI runs. Run it before every PR.
- `npm run lint`, `npm run format` (writes), `npm test` (fetch mocked), `npm run build`, `npm run preview`.
- `npm run dev` Vite dev server on port 5173; stop it yourself when done.

## Conventions

- Every dependency is an exact version (no `^`, `~`, `*`). `.npmrc` has `save-exact`, `ignore-scripts=true`, `engine-strict`, `audit-level=high`, `min-release-age=3`.
- npm is the package manager (`packageManager` pins it).
- React stays on 18, Redux on 4 and redux-observable on 2 (see ADR 0001).
- The current page lives in the URL (`/list?page=N`, `/list/:itemId`).
- Only `VITE_*` variables reach the bundle, so they are public.
- GitHub Actions are pinned by full commit SHA with a `# vX.Y.Z` comment.
- Dependabot PRs use the `⬆️` commit prefix.

## Do not

- Do not loosen pins, add `^`/`~`, or switch to pnpm or yarn.
- Do not bump React to 19 without replacing Semantic UI React (Dependabot ignores `react`, `react-dom`, `redux` and `react-redux` majors on purpose).
- Do not enable dependency lifecycle scripts.
- Do not commit secrets or `.env*`; do not put secrets in `VITE_*` variables.
- Do not add deploy jobs or secrets to CI.
