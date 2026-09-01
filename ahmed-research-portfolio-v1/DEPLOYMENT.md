# Portfolio V2.1 — Drop-In Deployment

The production repository currently uses `ahmed-research-portfolio-v1/` as the deployed folder.

To preserve the existing Vercel setup, use the drop-in ZIP and replace the contents of that folder with the V2.1 files.

## Replace / add

- `index.html`
- `styles.css`
- `script.js`
- `portfolio-data.json`
- `README.md`
- `vercel.json`
- `research/ai-agriculture/index.html`
- `research/ai-weather-water/index.html`

## Deployment rule

Commit the replacement to `main`. If Vercel is still configured with Root Directory `ahmed-research-portfolio-v1`, no new Vercel project is required.
