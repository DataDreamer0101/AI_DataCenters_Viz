# The Rise of AI Data Centers: Compute, Energy and Environmental Impact

An interactive dashboard on where AI data centers are, how fast they are growing, and what they mean for electricity demand and sustainability.

DS 360 Data Visualization · Air University · Submitted to Dr. Faiza Qamar

**Live dashboard:** https://summayarao14.github.io/AI_DataCenters_Viz/

## Research questions

1. Where are major AI data centers located, and how is AI infrastructure distributed globally?
2. How has AI data center capacity and computing power grown over time?
3. What is the relationship between AI compute capacity and electricity requirements?
4. Which organizations are leading the expansion?
5. How is this growth influencing global electricity demand?
6. What sustainability challenges come with it?

The dashboard also has a section on chips, cooling equipment and water use.

## Data sources

| Source | Used for |
|---|---|
| [Epoch AI, AI Data Centers](https://epoch.ai/data/ai-data-centers) | Sites, owners, timelines, power, compute, chips and cooling |
| [Our World in Data, Energy](https://ourworldindata.org/energy) | Electricity demand, electricity mix and carbon intensity |

## Tech stack

- **Dashboard:** Next.js (React), Recharts, React-Leaflet
- **Data processing:** Python and pandas, in a Colab notebook
- **Hosting:** GitHub Pages, deployed by GitHub Actions

## Repository structure

| Path | Contents |
|---|---|
| `AI-Datacenters-Dashboard/` | The web app |
| `DV_PULJECT.ipynb` | Data cleaning, exploration and export |
| `data_centers/` | Raw Epoch AI files |
| `datasets/` | Cleaned and summary CSV files |
| `DV_ProjectProposal.docx` | Original project proposal |

## Run locally

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/SummayaRao14/AI_DataCenters_Viz.git
cd AI_DataCenters_Viz/AI-Datacenters-Dashboard
npm install
npm run dev
```

Then open http://localhost:3000/AI_DataCenters_Viz

## Update the data

1. Open `DV_PULJECT.ipynb` in Google Colab.
2. Upload the CSV files from `data_centers/` and `owid_energy.xlsx` to the notebook's working folder.
3. Run all cells. The notebook downloads `dashboard_data.zip`.
4. Copy the JSON files from the zip into `AI-Datacenters-Dashboard/public/data/`. Keep `world.json`, which is not in the zip.

## Limitations

- Values after the data cut-off are based on announced projects. They are not forecasts of total market growth.
- Shares of national electricity demand assume sites draw full power all year, so they are upper bounds.
- Grid data uses each country's latest available year (2024 or 2025).
- Sites with no listed owner are left out of the owner leaderboard.
- Some map locations are approximate.

## Changes from the proposal

- The dashboard is a static Next.js site, so no FastAPI backend was needed.
- Charts in the dashboard use Recharts.
- The IEA *Energy and AI* data is not used in the current analysis.

## Team

- Hamza Ameen
- Summaya Khalid Rao
- Ahmed Ali Subhani Khalid

## Credits

Data center data: Epoch AI, "AI data centers", https://epoch.ai/data/ai-data-centers, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Energy data: Our World in Data. Map tiles: © OpenStreetMap contributors.
