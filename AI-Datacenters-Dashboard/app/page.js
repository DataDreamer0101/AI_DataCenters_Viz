import { getData } from "../lib/data";
import Hero from "../components/Hero";
import GrowthChart from "../components/GrowthChart";
import ScatterSection from "../components/ScatterSection";
import Leaderboard from "../components/Leaderboard";
import GridImpact from "../components/GridImpact";
import ChipsCooling from "../components/ChipsCooling";
import SitesMap from "../components/SitesMap";
import CountryRanking from "../components/CountryRanking";
import FacilitiesTable from "../components/FacilitiesTable";
import Sustainability from "../components/Sustainability";
import CompareSites from "../components/CompareSites";
import Nav from "../components/Nav";
import Methods from "../components/Methods";
import ScrollReveal from "../components/ScrollReveal";
import Tabs from "../components/Tabs";
import SectionHead from "../components/SectionHead";

const n = (v) => Math.round(v).toLocaleString("en-US");
const list = (arr) => arr.join(", ").replace(/, ([^,]*)$/, " and $1");
const the = (c) => (/^United/.test(c) ? "the " : "") + c;
const CI = "electricity_carbon_intensity_gco2eq_per_kwh";

export default async function Home() {
  const data = await getData();
  const { meta, world, yearly, scatter, owners, countries, chips, cooling, sites } = data;

  const byCompute = [...owners.owners].sort((a, b) => b.h100e - a.h100e);
  const byPower = [...owners.owners].sort((a, b) => b.power_mw - a.power_mw);
  const byCount = [...owners.owners].sort((a, b) => b.n_centers - a.n_centers);
  const topFiveShare = Math.round((byCompute.slice(0, 5).reduce((t, o) => t + o.h100e, 0) / owners.owners.reduce((t, o) => t + o.h100e, 0)) * 100);

  const topShare = [...countries].sort((a, b) => b.share_of_demand_2030_pct - a.share_of_demand_2030_pct).slice(0, 3);
  const totalNow = Math.round(countries.reduce((t, c) => t + (c.dc_emissions_mt || 0), 0));
  const total2030 = Math.round(countries.reduce((t, c) => t + ((c.power_mw_2030 * 8760) / 1e6) * c[CI] / 1000, 0));
  const heavy = countries.filter((c) => c[CI] > 300).sort((a, b) => b.power_mw_2030 - a.power_mw_2030);
  const heavyShare = Math.round((heavy.reduce((t, c) => t + c.power_mw_2030, 0) / countries.reduce((t, c) => t + c.power_mw_2030, 0)) * 100);
  const water = cooling.water_top[0];

  const h100 = chips.specs.find((c) => c.chip === "H100");
  const best = [...chips.specs].filter((c) => c.tdp_w && c.h100e_per_chip).sort((a, b) => b.h100e_per_chip - a.h100e_per_chip)[0];
  const lastYear = Math.max(...chips.mix_by_year.map((r) => r.year));
  const lastMix = chips.mix_by_year.filter((r) => r.year === lastYear);
  const ngShare = Math.round((lastMix.filter((r) => ["Nvidia", "Google"].includes(r.designer)).reduce((t, r) => t + r.units, 0) / lastMix.reduce((t, r) => t + r.units, 0)) * 100);
  const perKw = (c) => c.h100e_per_chip / (c.tdp_w / 1000);

  const sitesRows = sites.map((x) => ({
    name: x.name, owner: x.owner, country: x.country, latitude: x.lat, longitude: x.lon, approximate_location: x.approx_location,
    operating_now: x.is_active, power_mw_today: x.power_mw, power_mw_2030_plan: x.power_by_year["2030"], h100e_today: x.h100e,
    capex_bn: x.capex_bn, chip_types: x.chip_types, users: (x.users || []).join("; "),
  }));
  const mixRows = countries.map((c) => ({
    country: c.country, renewables_pct: c.renewables_electricity_share_pct, low_carbon_pct: c.low_carbon_electricity_share_pct,
    fossil_pct: c.fossil_fuels_electricity_share_pct, carbon_intensity_gco2_per_kwh: c[CI],
    dc_emissions_today_mt: c.dc_emissions_mt, dc_emissions_2030_plan_mt: +(((c.power_mw_2030 * 8760) / 1e6) * c[CI] / 1000).toFixed(2),
  }));

  return (
    <>
      <ScrollReveal />
      <Nav />
      <main id="top">
        <Hero meta={meta} />

        <section className="section" id="map">
          <SectionHead rq="Research question 1" title="Where are major AI data centers located?"
            files={[{ label: "All sites", filename: "ai_data_centers_sites.csv", rows: sitesRows }, { label: "Country summary", filename: "country_summary.csv", rows: countries }]} />
          <p className="intro">
            {Math.round((sites.filter((x) => x.country === "United States").length / sites.length) * 100)}% of the tracked sites are in the United States.
            Press play to watch capacity appear year by year, search for a site, or open the country ranking.
          </p>
          <Tabs tabs={[
            { id: "map", label: "Map", content: <SitesMap sites={sites} /> },
            { id: "rank", label: "Ranking by country", content: <CountryRanking countries={countries} /> },
          ]} />
        </section>

        <section className="section" id="growth">
          <SectionHead rq="Research question 2" title="How fast is AI infrastructure growing?" files={[{ label: "Yearly totals", filename: "yearly_totals.csv", rows: yearly }]} />
          <p className="intro">
            Total power across the tracked sites rises from {n(meta.power_mw_2025)} MW at the end of 2025 to {n(meta.power_mw_2030)} MW in the 2030 plans.
            Values after {meta.projection_starts_after} come from announced projects, so the flattening after 2028 is not a forecast that growth stops.
          </p>
          <GrowthChart yearly={yearly} />
        </section>

        <section className="section" id="compute-power">
          <SectionHead rq="Research question 3" title="More compute means more power" files={[{ label: "Compute vs power", filename: "compute_vs_power.csv", rows: scatter.points }]} />
          <p className="intro">
            Each dot is one active data center. Compute and power move almost in a straight line, at roughly {scatter.stats.mw_per_1k_h100e_slope.toFixed(1)} MW per 1,000 H100-equivalent chips.
          </p>
          <ScatterSection scatter={scatter} />
        </section>

        <section className="section" id="owners">
          <SectionHead rq="Research question 4" title="Who owns the AI infrastructure?" files={[{ label: "Owners", filename: "owners.csv", rows: owners.owners }, { label: "All sites", filename: "ai_data_centers_sites.csv", rows: sitesRows }]} />
          <p className="intro">
            {byCount[0].owner_clean === byCompute[0].owner_clean && byCompute[0].owner_clean === byPower[0].owner_clean
              ? `${byCount[0].owner_clean} leads on all three measures, with ${byCount[0].n_centers} sites.`
              : `${byCount[0].owner_clean} has the most sites (${byCount[0].n_centers}), ${byCompute[0].owner_clean} the most compute and ${byPower[0].owner_clean} the most power.`}
            {" "}The five largest owners hold about {topFiveShare}% of all compute with a listed owner.
          </p>
          <Tabs tabs={[
            { id: "owners", label: "Leaderboard", content: <Leaderboard owners={owners.owners} unknownSites={owners.unknown_owner_sites} /> },
            { id: "facilities", label: "Largest facilities", content: <FacilitiesTable sites={sites} /> },
            { id: "compare", label: "Compare two sites", content: <CompareSites sites={sites} /> },
          ]} />
        </section>

        <section className="section" id="grid">
          <SectionHead rq="Research question 5" title="What does it mean for electricity demand?" files={[{ label: "Grid impact by country", filename: "grid_impact_by_country.csv", rows: countries }]} />
          <p className="intro">
            Worldwide the tracked sites are a small share of electricity use, but the load is concentrated. On the 2030 plans they would use up to {list(topShare.map((c) => `${c.share_of_demand_2030_pct}% in ${the(c.country)}`))} of national demand,
            up from {list(topShare.map((c) => `${c.share_of_demand_pct}%`))} today. These are upper bounds at full load.
          </p>
          <div className="facts">
            <div><b>{world.share_now_pct}%</b><span>of world electricity demand today (upper bound)</span></div>
            <div><b>{world.share_2030_pct}%</b><span>on the 2030 plans, compared with {world.world_year} demand</span></div>
            <div><b>{n(world.world_demand_twh)} TWh</b><span>world electricity demand in {world.world_year}</span></div>
          </div>
          <Tabs tabs={[
            { id: "share", label: "Today vs 2030", content: <GridImpact countries={countries} view="share" /> },
            { id: "bubble", label: "Demand vs grid cleanliness", content: <GridImpact countries={countries} view="bubble" /> },
          ]} />
        </section>

        <section className="section" id="sustainability">
          <SectionHead rq="Research question 6" title="What are the sustainability challenges?" files={[{ label: "Sustainability data", filename: "sustainability_by_country.csv", rows: mixRows }]} />
          <p className="intro">
            What this means for the climate depends on where sites are built and what powers the local grid. The world average is {world.world_carbon_intensity} gCO₂ per kWh, with {world.world_renewables_share_pct}% of electricity from renewables ({world.world_year}).
          </p>
          <div className="cards">
            <div className="card"><h3>Capacity on carbon-heavy grids</h3><p>{heavyShare}% of planned 2030 power is in countries whose grids emit more than 300 gCO₂/kWh, led by {list(heavy.slice(0, 3).map((c) => the(c.country)))}.</p></div>
            <div className="card"><h3>Emissions rise with capacity</h3><p>At full load the tracked sites would emit about {totalNow} million tonnes of CO₂ a year today, and about {total2030} million tonnes on the 2030 plans if grid mixes did not change.</p></div>
            <div className="card"><h3>Water is a second constraint</h3><p>Only a minority of sites report water use. The largest reported peak is {water.data_center} at {water.water_mgd} million gallons per day.</p></div>
          </div>
          <Tabs tabs={[
            { id: "mix", label: "Electricity mix", content: <Sustainability countries={countries} view="mix" /> },
            { id: "co2", label: "Estimated CO₂", content: <Sustainability countries={countries} view="co2" /> },
          ]} />
        </section>

        <section className="section" id="chips">
          <SectionHead title="What is inside: chips and cooling"
            files={[{ label: "Chips by year", filename: "chips_by_year.csv", rows: chips.mix_by_year }, { label: "Chip specs", filename: "chip_specs.csv", rows: chips.specs }, { label: "Water use", filename: "water_use_top_sites.csv", rows: cooling.water_top }]} />
          <p className="intro">
            Nvidia and Google account for about {ngShare}% of the chips (by count) in the {lastYear} plans.
            {h100 && best ? ` ${best.chip} is rated at ${best.h100e_per_chip.toFixed(1)}× an H100 while drawing ${Math.round(best.tdp_w).toLocaleString("en-US")} W (an H100 draws ${Math.round(h100.tdp_w)} W), about ${(perKw(best) / perKw(h100)).toFixed(1)}× the compute per watt.` : ""}
          </p>
          <Tabs tabs={[
            { id: "chips", label: "Chips by designer", content: <ChipsCooling chips={chips} cooling={cooling} view="chips" /> },
            { id: "power", label: "Power per chip", content: <ChipsCooling chips={chips} cooling={cooling} view="power" /> },
            { id: "cooling", label: "Cooling equipment", content: <ChipsCooling chips={chips} cooling={cooling} view="cooling" /> },
            { id: "water", label: "Water use", content: <ChipsCooling chips={chips} cooling={cooling} view="water" /> },
          ]} />
        </section>

        <Methods notes={meta.notes} />
        <footer className="footer">DS 360 Data Visualization · Air University · Data: Epoch AI, Our World in Data</footer>
      </main>
    </>
  );
}
