# AI Data Centers Dashboard (DS 360)

Interactive Next.js dashboard: "The Rise of AI Data Centers: Compute, Energy and Environmental Impact".

## Run it
1. Install Node.js 20 or newer.
2. Open a terminal in THIS folder (the one that contains package.json).
3. `npm install`
4. `npm run dev`
5. Open http://localhost:3000

## Update the data
Replace the files in `public/data/` with new exports from the Colab notebook (same file names). Keep `world.json`.

## Deploy (Vercel)
Put this folder in a GitHub repository (without node_modules), import it on vercel.com and click Deploy.

## Map tiles
The map uses OpenStreetMap tiles (free, no key). To use CARTO's basemap instead, request a free key at carto.com/basemaps/apikey,
create `.env.local` containing `NEXT_PUBLIC_CARTO_KEY=your_key`, and restart.

## Structure
- `app/page.js`   page layout and section text (numbers come from the data)
- `lib/data.js`   loads all JSON files on the server
- `components/`   one file per chart or widget
