# The Rise of AI Data Centers (DS 360)

Interactive Next.js dashboard. Data comes from the Colab notebook as JSON files in `public/data/`.

## Run it
1. Install Node.js 20 or newer.
2. In this folder (the one that contains `package.json`): `npm install`
3. `npm run dev`, then open http://localhost:3000

## Update the data
Replace the files in `public/data/` with new exports from the notebook (same file names).

## Deploy (Vercel)
1. Put this folder in a GitHub repository (do not upload `node_modules`).
2. On vercel.com choose "Add New Project", import the repository, keep the defaults, click Deploy.

## Structure
- `app/page.js`          page layout and section text (numbers come from the data)
- `lib/data.js`          loads all JSON files on the server
- `components/`          Hero, GrowthChart, ScatterSection, Leaderboard, SitesMap, GridImpact, ChipsCooling, Methods, Nav

## Map tiles
The map uses OpenStreetMap tiles (free, no key). To use CARTO's dark basemap instead, request a free key at
carto.com/basemaps/apikey, create a file `.env.local` in this folder containing `NEXT_PUBLIC_CARTO_KEY=your_key`, and restart `npm run dev`.
