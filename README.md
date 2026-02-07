# John Paul Frace – Portfolio

Single-page portfolio built with React and Vite. Content is driven by `src/data/resume.js`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
```

Output is in the `dist` folder. Preview the build:

```bash
npm run preview
```

## Deploy

- **GitHub Pages:** Push the repo, then in Settings → Pages set source to "GitHub Actions" or deploy the `dist` folder (e.g. with `gh-pages` or a custom workflow).
- **Netlify:** Connect the repo and set build command `npm run build`, publish directory `dist`.
- **Vercel:** Connect the repo; Vite is detected automatically. Publish directory is `dist`.

To update the portfolio, edit `src/data/resume.js` and rebuild.
