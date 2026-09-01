# Ahmed Hussein Ismail — Research Portfolio V2.1

Production-ready static research portfolio for GitHub + Vercel.

## V2.1 principles

- One authoritative public portfolio.
- General research identity; no professor names in public navigation.
- Two research pathways:
  - `/research/ai-agriculture/`
  - `/research/ai-weather-water/`
- Explicit maturity labels for completed, active, developing and proposed work.
- One published article and three manuscripts under peer review.
- Personal email is primary; Haramaya email is secondary/academic.
- `portfolio-data.json` is the structured source of truth for profile, publications, projects, education and technical capabilities.


## V2.1 presentation layer

- Added a curated **Selected Evidence** section using real portfolio signals rather than decorative or fabricated charts.
- Added explicit proof sections to both doctoral research pathways.
- Made the AAI attribution to **IGAD / ICPAC Hackathon 2026** explicit.
- Preserved the dark/light research-first visual system and dependency-free static deployment.

## Structure

```text
/
├── index.html
├── styles.css
├── script.js
├── portfolio-data.json
└── research/
    ├── ai-agriculture/
    │   └── index.html
    └── ai-weather-water/
        └── index.html
```

## Deploy

Deploy the repository root or this folder as a static site on Vercel. No build command is required.

## Source-of-truth updates

For publication status, project maturity, skills or contact details, update `portfolio-data.json` first. The homepage uses this file to render publications, projects, skills and contact links when served over HTTP/HTTPS. Static fallback content remains in the HTML for resilience and SEO.

## Accuracy rule

Do not relabel proposed doctoral directions or developing proofs of concept as completed research.
