# Sekar Engineering Works — Business Showcase Website

Responsive bilingual (English & Tamil) static business website for **Sekar Engineering Works**, a mild-steel (MS) fabrication and engineering workshop based in **Vadalur, Tamil Nadu, India**.

Built with **React**, **Vite**, **React Router (`HashRouter`)**, and **Lucide React**, ready for **GitHub Pages** deployment.

## Features

- **7 Pages**: Home, About Us, Services, Design Gallery, Industrial Experience, Equipment Rental, and Contact Us
- **Bilingual Localization**: Full English (`en.json`) and Tamil (`ta.json`) translation dictionaries with `localStorage` persistence
- **Light & Dark Themes**: Centralized CSS design tokens using the brand palette (`#20252B`, `#68737D`, `#C5CBD1`, `#F47721`, `#F5F6F7`) with persistence
- **Design Gallery & Lightbox**: Filterable by category and design style (Modern / Traditional / Industrial), with clear labeling separating **Actual Workshop Photo** from **Sample Design / Illustrative Design**
- **Direct Contact Actions**: Click-to-call (`tel:`), email (`mailto:`), and prefilled WhatsApp links for both listed phone numbers (`9442391167`, `6369093176`)
- **Custom Brand Identity**: Geometric SVG logo variants (`sekar-logo-light.svg`, `sekar-logo-dark.svg`, `favicon.svg`)
- **GitHub Pages Ready**: Hash-based routing (`HashRouter`), relative Vite `base: './'`, and automated GitHub Actions deployment workflow

## Local Development

```bash
npm install
npm run dev
```

Build the production bundle:

```bash
npm run build
npm run preview
```

## Replacing Sample Images With Completed Project Photos

All images live inside `public/images/`:

- `public/images/workshop/` — Genuine workshop photographs uploaded by the owner
- `public/images/gates/` — Gate design references (replace with actual photos when ready)
- `public/images/grill-doors/` — Grill door design references
- `public/images/window-grills/` — Window grill design references
- `public/images/sheds/` — Shed design references
- `public/images/railings/` — Staircase and balcony railing references
- `public/images/industrial/` — Industrial fabrication illustrative schematic
- `public/images/custom/` — Custom fabrication reference
- `public/images/rentals/` — Machine rental illustrative diagrams

When replacing a sample image with a real project photo, update its entry in `src/data/gallery.js` and change `sourceType: 'sample'` to `sourceType: 'actual'`.

## Deploying to GitHub Pages

1. Push this repository to GitHub with `main` as the default branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build `dist/` and publish the website over HTTPS.

## Pre-Launch Checklist (Open Items From BRD)

- [ ] Confirm exact street address and Google Maps pin (the signboard photo shows `Road Maruvai, Vadalur to Kumbakonam Main Road, Vadalur - 607303`)
- [ ] Confirm both phone numbers (`9442391167`, `6369093176`) are WhatsApp-enabled
- [ ] Review all Tamil copy in `src/translations/ta.json` with a fluent Tamil speaker
- [ ] Replace sample gallery designs with completed workshop photographs as supplied
- [ ] Confirm final list of machines available for rental
- [ ] Add approved canonical URL/custom domain if applicable
