# Hermes Dashboard (GitHub Build Ready)

This project packages your Hermes dashboard design as a Vite + React + TypeScript app that can build on GitHub Actions.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output goes to `dist/`.

## GitHub Actions

A build workflow is included at `.github/workflows/build.yml`.

It runs on push/PR/manual trigger and executes:
- `npm install`
- `npm run check`
- `npm run build`

After each successful run, download artifact `hermes-dashboard-dist` from the
workflow run page. It contains the built static site (`dist/`).

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial Hermes dashboard build setup"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## Notes

- This is a frontend dashboard mockup and does not call Hermes APIs yet.
- Backend integration can be added later with fetch calls to your Hermes endpoints.
