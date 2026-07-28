# TrimTrack Website

Public marketing site for [TrimTrack](https://apps.apple.com/us/app/trimtrack-haircut-tracker/id6760572658), an iPhone haircut tracker with AI hairstyle previews.

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The static site is written to `dist/`.

## Deployment

Pushes to `main` are built and deployed automatically with GitHub Actions to:

<https://speedy0697.github.io/trimtrack-website/>
