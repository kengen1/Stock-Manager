# Stock Manager

> [!WARNING]
> **Deprecated / archived.** This was a portfolio project simulating buying and selling stocks. It is no longer maintained or deployed, and the repository is archived (read-only). Dependencies were modernised (Create React App -> Vite + React 19) in December 2026 to clear Dependabot alerts before archiving.

Simple React application to simulate buying/selling stocks alongside viewing stock details.

## Getting started

```bash
npm install
npm start
```

The app uses the [Finnhub API](https://finnhub.io/). Put your API key in a
`.env` file in the project root:

```bash
REACT_APP_API_KEY=your_finnhub_api_key
```

## Scripts

- `npm start` / `npm run dev` — start the Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build
- `npm test` — run tests (Vitest)

Built with React, Vite and Tailwind CSS.
