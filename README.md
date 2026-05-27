# Paper Project Page

Astro-based project page for a paper on **video and text to audio generation**.
We frame the **modality coverage** problem and demonstrate strong performance on three tasks:

1. **Video + Text → Audio** generation
2. **Text-Conditioned** audio generation
3. **Comprehensive** audio generation

Each task shows a sticky-header video comparison grid (rows = samples, columns = Ours + baselines).

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/PAPER_PROJECT_PAGE/
npm run build    # static build to dist/
npm run check    # astro check
```

## Filling in content

All placeholder values are marked with `TODO:`. Search the repo:

```bash
grep -rn "TODO:" src/content public/videos/README.md astro.config.mjs
```

Drop your comparison videos at `public/videos/{task}/{sample}/{model}.mp4`.
See `public/videos/README.md` for the full convention.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on push to `main`.
Update `SITE` and `BASE` in `astro.config.mjs` to match your repo.
