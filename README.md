# Soil Moisture School 2027 · IIT Kharagpur — website

Soil Moisture School 2027, organised by the School of Water Resources, IIT Kharagpur.

- **Frontend:** React 18 + Vite (`src/`)
- **Backend:** Python serverless functions on Vercel (`api/`)
- **Applications:** Google Form (linked and optionally embedded)

## Updating content: edit one file

Everything on the site (dates, speakers, programme, sponsors, contact, the form link) lives in
**`content/site.json`**. The React app and the Python API both read it, so you never touch component code for content changes.

Common edits:

| What | Where in `site.json` |
|---|---|
| Dates | `event.datesText`, `event.startDate` (ISO, e.g. `"2027-03-15T09:00:00+05:30"` turns on the countdown), `importantDates` |
| Open applications | `application.isOpen: true`, `application.googleFormUrl` |
| Embed the form on the page | `application.googleFormEmbedUrl` (Google Form → Send → `<>` → copy the `src` URL) |
| Speakers | `speakers[]` — name, title, affiliation, photo (`/speakers/file.jpg`), bio |
| Logos | put files in `public/logos/`, set `sponsors[].logo` to `/logos/file.png` |
| Convener photo | `organizers[0].photo` |

Anything still showing **TBA** is a placeholder.

## Run locally

```bash
npm install
npm run dev          # frontend only, uses the bundled site.json
# or, with the Python API too:
npm i -g vercel && vercel dev
```

## API

| Endpoint | Purpose |
|---|---|
| `GET /api/content` | Site content as JSON (from `content/site.json`) |
| `GET /api/health` | Deployment status check |

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository. Vercel detects Vite; `vercel.json` already sets the build and the Python functions.
3. Deploy. The site will be at `https://<project-name>.vercel.app`. Choose the project name (e.g. `isms2027-iitkgp`) during import.

Every push to the main branch redeploys automatically, so editing `site.json` on GitHub is enough to update the live site.
