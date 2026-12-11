# Mozaika by Biograpi Living

Interactive site for Mozaika, a residential building on Gazapkhuli Street in Saburtalo, Tbilisi.

- One building, block code `MZ`: apartments on floors 5–22, 184 in total (Bitrix24 catalogue, section MOZAIKA, apartments only). Floors -1 to 4 (commercial and parking) are labels only.
- Languages: Georgian, English and Russian.
- Built from the Sakeni site ([SAKENI-3D-Landscape](https://github.com/gdvali777-jpg/SAKENI-3D-Landscape)), with the Hisni render behaviour: floors follow the building's curved lines, stay transparent at rest, and the hovered or tapped floor turns green with a tip saying how many apartments on it are free.

The site is meant for [https://mozaika.biograpi.ge/](https://mozaika.biograpi.ge/). `public/CNAME` is that domain. It replaces the earlier 360° site ([MOZAIKA-360](https://github.com/gdvali777-jpg/MOZAIKA-360)); its panorama `mozaika1` is copied into `public/pano/`.

Sales phone: 0322 500 505 (`tel:+995322500505`). WhatsApp: [https://api.whatsapp.com/send?phone=995577353581](https://api.whatsapp.com/send?phone=995577353581).

## What the site does not have yet

The catalogue has no apartment type, room count or floor drawing for Mozaika, and there is no 3D model. So the site is render-led: render → floor → apartment card with area, living and summer area, view, side, status, and a price only when the apartment is available. When floor plans (PDF or DWG) and a high-resolution render arrive from the designers, plans and the 3D view can be added (`PROJECT.has3d` in `src/project.config.js`).

## Run locally

```bash
npm ci
npm run dev
```

Vite uses `base: '/'`. Open [http://localhost:5173/](http://localhost:5173/). GTM loads only on mozaika.biograpi.ge.

## Deploy

Pushes to `main`, and manual runs from the Actions tab, build the site and upload `dist/` to GitHub Pages (`.github/workflows/pages.yml`). On the repository, **Settings → Pages → Source** is **GitHub Actions**.

## Data

| Output | Script | Source |
| --- | --- | --- |
| `public/data/apartments.json` | `scripts/build-mozaika-data.py` | `scripts/mozaika-bitrix-2026-12-10.txt`, a read-only export of the Bitrix24 catalogue (section MOZAIKA, ფართის ტიპი = ბინა), 10 Dec 2026 21:48 |
| status and price updates | `scripts/refresh-inventory.mjs` | Bitrix24 REST, list/get methods only (`.github/workflows/refresh-inventory.yml`) |
| `public/data/render-frames.json` | measured by hand | street render, see `docs/RENDER-FRAMES.md` |

Prices are stored only for available apartments. The data holds no client, deal or product identifiers.

The refresh workflow needs the repository secret `BITRIX_WEBHOOK_URL` (an inbound webhook on crm.biograpi.ge with catalogue read access). Without it the run does nothing. Changes arrive as a pull request.

## Lead form

The request button loads the Bitrix24 forms 18 (Georgian) and 19 (English), "Mozaika 3D Tour". Leads go to Mariam Bakhtadze with source "Website 3D Tour" and preferred project MOZAIKA.

## UI

The site opens on the render (`?view=block&tower=MZ&block=MZ&mode=render`). Deep links: `?view=floor&tower=MZ&floor=20`, `?apt=MZ-20-163`, `?lang=ka|en|ru`.

## Tests

```bash
npm run test:data
npx playwright test --config=playwright.smoke.config.js
```
