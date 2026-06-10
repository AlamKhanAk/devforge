# DevForge

Small, fast developer tools that run **entirely in your browser** — no accounts,
no servers, no tracking, and they keep working offline once loaded.

**Live:** https://alamkhanak.github.io/devforge/

## Tools

- **Cron Expression Builder** — build cron expressions with visual controls, read
  them back in plain English, and preview the next runs. _(coming soon)_
- **JSON → TypeScript Types** — paste JSON and get clean `interface`/`type`
  definitions, with options for optional and readonly fields. _(coming soon)_

## Tech

Vite · React · TypeScript · Tailwind CSS v4 · HashRouter. Deployed to GitHub Pages
via GitHub Actions on push to `main`.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck + production build
npm run preview  # preview the production build
```

> The Vite `base` is set to `/devforge/` to match the GitHub Pages subpath.

## License

[MIT](LICENSE)
