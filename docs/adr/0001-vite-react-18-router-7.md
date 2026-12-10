# 0001. Replace Create React App with Vite, keep React 18, move to React Router 7

- Status: Accepted
- Date: 2026-12-09

## Context

The 2019 solution was built with Create React App and `connected-react-router`, which is abandoned. The app is a small showcase of Redux with redux-observable epics and Semantic UI React, and its behavior (paginated list, detail page, back to the same page, loading/error/empty states) was kept.

## Decision

- Build and test with Vite 8 and Vitest with Testing Library.
- Keep React 18.3.1, not 19: Semantic UI React 2.1.5 supports up to React 18 and relies on `findDOMNode`.
- Keep Redux 4 with redux-observable 2, because the redux-observable version for Redux 5 was still a release candidate.
- Replace `connected-react-router` with React Router 7 hooks. The page lives in the URL (`/list?page=N`, `/list/:itemId`), so it survives reloads and back/forward.
- The "backend" stays a static `public/ads.json`; `VITE_API_URL` can point to another source of the same shape.

## Consequences

- React 19 requires replacing Semantic UI React; Dependabot ignores `react` and `react-dom` majors, and also `redux` and `react-redux` majors.
- Redux and redux-observable majors should be revisited when the Redux 5 line is stable.
- Tests cover the API, reducer, epics and the whole app with `fetch` mocked.
