import { getData } from "../lib/data";
import Hero from "../components/Hero";
import GrowthChart from "../components/GrowthChart";
import ScatterSection from "../components/ScatterSection";
import DataCheck from "../components/DataCheck";

const n = (v) => Math.round(v).toLocaleString("en-US");

export default async function Home() {
  const data = await getData();
  const { meta, yearly, scatter } = data;
  return (
    <main>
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

      <DataCheck data={data} />
    </main>
  );
}
