# The Rise of AI Data Centers (DS 360)

Next.js dashboard. Data comes from the Colab notebook as JSON files in `public/data/`.

## Run it
1. Install Node.js 20 or newer.
2. In this folder: `npm install`
3. `npm run dev` then open http://localhost:3000

## Update the data
Replace the files in `public/data/` with the ones from `dashboard_data.zip` (same names).

## Structure
- `lib/data.js`            loads all JSON files on the server
- `components/Hero.js`     headline numbers (animated)
- `components/DataCheck.js` temporary panel, delete when sections are added
