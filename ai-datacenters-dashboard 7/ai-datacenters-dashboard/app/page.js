import { getData } from "../lib/data";
import Hero from "../components/Hero";
import GrowthChart from "../components/GrowthChart";
import ScatterSection from "../components/ScatterSection";
import Leaderboard from "../components/Leaderboard";
import GridImpact from "../components/GridImpact";
import ChipsCooling from "../components/ChipsCooling";
import SitesMap from "../components/SitesMap";
import Nav from "../components/Nav";
import Methods from "../components/Methods";

const n = (v) => Math.round(v).toLocaleString("en-US");

export default async function Home() {
  const data = await getData();
  const { meta, yearly, scatter, owners, countries, chips, cooling, sites } = data;
  const h100 = chips.specs.find((c) => c.chip === "H100");
  const best = [...chips.specs].filter((c) => c.tdp_w && c.h100e_per_chip).sort((a, b) => b.h100e_per_chip - a.h100e_per_chip)[0];
  const lastYear = Math.max(...chips.mix_by_year.map((r) => r.year));
  const lastMix = chips.mix_by_year.filter((r) => r.year === lastYear);
  const ngShare = Math.round((lastMix.filter((r) => ["Nvidia", "Google"].includes(r.designer)).reduce((t, r) => t + r.units, 0) / lastMix.reduce((t, r) => t + r.units, 0)) * 100);
  const perKw = (c) => c.h100e_per_chip / (c.tdp_w / 1000);
  const topShare = [...countries].sort((a, b) => b.share_of_demand_2030_pct - a.share_of_demand_2030_pct).slice(0, 3);
  const totalEmissions = Math.round(countries.reduce((t, c) => t + (c.dc_emissions_mt || 0), 0));
  const byCompute = [...owners.owners].sort((a, b) => b.h100e - a.h100e);
  const byPower = [...owners.owners].sort((a, b) => b.power_mw - a.power_mw);
  const byCount = [...owners.owners].sort((a, b) => b.n_centers - a.n_centers);
  const topFiveShare = Math.round((byCompute.slice(0, 5).reduce((t, o) => t + o.h100e, 0) / owners.owners.reduce((t, o) => t + o.h100e, 0)) * 100);
  return (
    <>
      <Nav />
      <main id="top">
      <Hero meta={meta} />

      <section className="section" id="growth">
        <h2>How fast is AI infrastructure growing?</h2>
        <p className="muted">
          Total power across the tracked sites rises from {n(meta.power_mw_2025)} MW at the end of 2025 to {n(meta.power_mw_2030)} MW
          in the 2030 plans. Year-end values after {meta.projection_starts_after} come from announced projects, so the flattening after 2028
          reflects what has been announced so far, not a forecast that growth stops.
        </p>
        <GrowthChart yearly={yearly} />
      </section>

      <section className="section" id="compute-power">
        <h2>More compute means more power</h2>
        <p className="muted">
          Each dot is one active data center. Compute and power move together almost in a straight line, at roughly
          {" "}{scatter.stats.mw_per_1k_h100e_slope.toFixed(1)} MW for every 1,000 H100-equivalent chips. Hover a dot for the site.
        </p>
        <ScatterSection scatter={scatter} />
      </section>

      <section className="section" id="owners">
        <h2>Who owns the AI infrastructure?</h2>
        <p className="muted">
          {byCount[0].owner_clean === byCompute[0].owner_clean && byCompute[0].owner_clean === byPower[0].owner_clean
            ? `${byCount[0].owner_clean} leads on all three measures, with ${byCount[0].n_centers} sites.`
            : `${byCount[0].owner_clean} has the most sites (${byCount[0].n_centers}), ${byCompute[0].owner_clean} has the most compute and ${byPower[0].owner_clean} has the most power.`}
          {" "}The five largest owners hold about {topFiveShare}% of all compute with a listed owner. Switch the metric to see how the ranking changes.
        </p>
        <Leaderboard owners={owners.owners} unknownSites={owners.unknown_owner_sites} />
      </section>

      <section className="section" id="map">
        <h2>Where are they?</h2>
        <p className="muted">
          {Math.round((sites.filter((x) => x.country === "United States").length / sites.length) * 100)}% of the tracked sites are in the United States.
          Press play to watch capacity appear year by year, or filter to a single country. Click a circle for details.
        </p>
        <SitesMap sites={sites} />
      </section>

      <section className="section" id="grid">
        <h2>What does it mean for the power grid?</h2>
        <p className="muted">
          On the 2030 plans, tracked data centers would use up to {topShare.map((c) => `${c.share_of_demand_2030_pct}% in ${/^United/.test(c.country) ? "the " : ""}${c.country}`).join(", ").replace(/, ([^,]*)$/, " and $1")} of national electricity demand,
          up from {topShare.map((c) => `${c.share_of_demand_pct}%`).join(", ").replace(/, ([^,]*)$/, " and $1")} today. At full load, today's sites would emit roughly {totalEmissions} million tonnes of CO₂ a year
          using each country's average grid mix. These are upper bounds, not measurements.
        </p>
        <GridImpact countries={countries} />
      </section>

      <section className="section" id="chips">
        <h2>What is inside: chips and cooling</h2>
        <p className="muted">
          Nvidia and Google account for about {ngShare}% of the chips (by count) in the {lastYear} plans, with Amazon and Huawei growing quickly.
          {h100 && best ? ` Newer chips pack far more compute into each package: ${best.chip} is rated at ${best.h100e_per_chip.toFixed(1)}× an H100 while drawing ${Math.round(best.tdp_w).toLocaleString("en-US")} W (an H100 draws ${Math.round(h100.tdp_w)} W), which is about ${(perKw(best) / perKw(h100)).toFixed(1)}× the compute per watt.` : ""}
        </p>
        <ChipsCooling chips={chips} cooling={cooling} />
      </section>

      <Methods notes={meta.notes} />
      <footer className="footer">DS 360 Data Visualization · Air University · Data: Epoch AI, Our World in Data</footer>
      </main>
    </>
  );
}
