# RhizoLab

An interactive virtual contaminant-transport laboratory for exploring the journey from soil to root to shoot. Built with React, TypeScript, and Vite. No backend, account, credentials, or external services are required. Fonts ship with the app.

## Develop

Use Node.js 24 (see `.nvmrc`). From this checkout:

```sh
npm ci --cache /workspace/.npm
npm run dev -- --port 5173
```

The development server listens on all interfaces. Open it through your development environment's port forwarding. Each cloud task is already isolated; use the existing checkout rather than creating a Git worktree.

## Validate

```sh
npm test
npm run build
npm run test:e2e
```

Model tests check uptake bounds, available-pool conservation, ionization, plant barriers, and particle responses. Browser tests cover parameter changes, local persistence, comparisons, CSV export, guided scenarios, and mobile navigation. Browser tests use `/usr/bin/chromium`; override `CHROMIUM_PATH` for another installed Chromium executable. The Playwright runner starts Vite automatically when it is not already running. To install Playwright's own Chromium on another platform, run `npx playwright install chromium` and set `CHROMIUM_PATH` to its executable.

Production output is generated in `dist/`. Run `npm run preview` for a local production check or serve `dist/` from any static hosting service.

## Public deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys this app to GitHub Pages on pushes to `main`, or through a manual workflow run. In the repository's Settings → Pages, set the build source to **GitHub Actions** before running the deployment. The workflow needs Pages write permission and an OIDC token; it does not require a hosting API key.

The deployment build uses `npm run build -- --base=/plant-uptake/` so scripts, fonts, and the favicon work under the repository path. After a successful deployment, the intended public URL is `https://zhangweilan.github.io/plant-uptake/`. This address is not live merely because the workflow file exists: the repository must be pushed, Pages enabled, and the deployment must finish successfully. Publishing a Codex environment snapshot does not deploy this website.

## Student workflow

- Switch between molecules and nanoparticles; adjust contaminant, soil, and plant parameters.
- Inspect the four transport stages and their relative resistance contributions.
- Track root and shoot accumulation over 24 hours, 72 hours, or 7 days.
- Try guided experiments about ionization, nanoparticle coating, and root maturation.
- Save named experiments in the browser notebook, reload them, or compare a saved shoot curve with the active experiment.
- Export parameters and the full time series to CSV.
- Read the field guide for the equations, interpretations, and limitations.

Notebook data is stored only in this browser's local storage. It is not synchronized between devices and can be removed by clearing browser storage.

## Model scope

This is an uncalibrated, heuristic teaching model, not a quantitative environmental prediction. Coefficients illustrate relationships, including size exclusion, ionization-dependent entry, hydrophobic retention, particle aggregation, and anatomical barriers. They are not fitted to a particular contaminant, soil, or plant.

`src/model.ts` contains the pure calculation function, defaults, and guided scenarios. Each stage has a transmission factor T between 0 and 1. Relative resistance is −ln(T) normalized across the four stages. A first-order uptake curve partitions an available pool into root and shoot tissue. The dose is normalized to 100%; percentages are not measured tissue concentrations.

Weak-acid and weak-base ionization use Henderson–Hasselbalch. Nanoparticle and dissolved behavior are mixed using the specified dissolved fraction; dynamic dissolution, detailed speciation, and a complete soil mass balance are not simulated. EC, calcium, and sodium form a heuristic ionic-effects index, not a physical ionic-strength calculation. Root traits can be adjusted independently even though they covary in nature. Suberin and lignin are relative abundance indices.

The in-app field guide describes all assumptions, including omitted transpiration, active transport, species differences, metabolism, and microbial processes. Use experiments to ask questions and compare directions of change, not to infer field uptake, food safety, or regulatory risk.
