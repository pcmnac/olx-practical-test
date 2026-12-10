# olx-practical-test

My solution to a practical test (React front end) from a recruitment process, 2019. The assignment text is not part of this repository.

The app lists classified ads from a JSON file, one page of the data at a time, with pagination, and opens a detail page for an ad (title, date, description, city and its parameters as labels). The page you came from is remembered so "Back" returns to it, and a loading state, an error message and an empty-list message are handled. It is a small showcase of **Redux + redux-observable** (epics with simulated network latency) and Semantic UI React.

## Requirements

- Node.js 22 or newer and npm 11.

## Install and run

```bash
npm ci
npm run dev       # Vite dev server on http://localhost:5173 (stop it yourself)
```

The "backend" is a static JSON file, `public/ads.json` (a list of pages, each `{ page, total_pages, ads }`), served with the app. Set `VITE_API_URL` (see [`.env.example`](./.env.example)) to read the same shape from somewhere else.

## Scripts

| Script            | What it does                                                                            |
| ----------------- | --------------------------------------------------------------------------------------- |
| `npm run dev`     | Vite dev server.                                                                        |
| `npm run build`   | Production build into `dist/`.                                                          |
| `npm run preview` | Serves `dist/` locally.                                                                 |
| `npm test`        | Vitest + Testing Library (jsdom): API, reducer, epics and the whole app (fetch mocked). |
| `npm run lint`    | ESLint (flat config, React and hooks rules).                                            |
| `npm run format`  | Prettier, writing changes (`format:check` only checks).                                 |
| `npm run check`   | Lint, format check, tests and build (what CI runs).                                     |

## Project layout

- `src/api/`: loads the JSON and returns a page or one ad (rejects with "Page not found" / "Item not found").
- `src/ducks/item.js`: action types and creators, reducer and epics for the list and the detail (the "ducks" layout); `src/conf/redux-store.js` wires reducer, epic middleware and, only while developing, the action logger.
- `src/components/`: `item-list` and `item-detail` are the containers (hooks: store, URL), `presenter.jsx` files are the pure views, `item-box.jsx` is one card.
- Routes: `/` redirects to `/list`; `/list?page=N`; `/list/:itemId`. The page lives in the URL, so it survives reloads and back/forward.
- Key choices and limits: React 18 (not 19: Semantic UI React 2.1 supports up to React 18 and relies on `findDOMNode`), Redux 4 with redux-observable 2 (the version for Redux 5 is still a release candidate), `connected-react-router` (abandoned) replaced by React Router 7 hooks.

## Supply-chain protections

- **No dependency install scripts.** `ignore-scripts=true` in `.npmrc`; nothing here needs one.
- **Exact versions, no ranges.** `save-exact=true`; every dependency entry is exact and `package-lock.json` is committed. CI installs with `npm ci`.
- **3-day quarantine.** `min-release-age=3` in `.npmrc`: npm refuses versions published less than 3 days ago.
- **Engines enforced.** `engine-strict=true` with `"engines": {"node": ">=22.0.0"}`; `packageManager` pins npm.
- **GitHub Actions pinned by SHA** (`uses: owner/repo@<sha> # vX.Y.Z`), `contents: read` permissions, CodeQL and dependency review on pull requests.
- **Dependabot** (`.github/dependabot.yml`) bumps everything weekly with a 3-day cooldown.
- `npm audit` runs in CI and fails on high or critical advisories (`audit-level=high`).

## Documentation

[AGENTS.md](./AGENTS.md) (guide for coding agents), [docs/adr](./docs/adr/README.md) (decision records) and [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT, see [LICENSE](./LICENSE).
