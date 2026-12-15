"use client";
import { useMemo } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";

const AXIS = "var(--axis)", GRID = "var(--grid)";
const TT = { background: "var(--tipbg)", border: "1px solid var(--grid)" };

export default function Sustainability({ countries, view = "mix" }) {
  const mix = useMemo(() => [...countries].sort((a, b) => b.power_mw_2030 - a.power_mw_2030).map((c) => ({
    country: c.country,
    Renewables: c.renewables_electricity_share_pct,
    "Other low-carbon": Math.max(c.low_carbon_electricity_share_pct - c.renewables_electricity_share_pct, 0),
    "Fossil fuels": c.fossil_fuels_electricity_share_pct,
  })), [countries]);

  const emissions = useMemo(() => [...countries].map((c) => ({
    country: c.country,
    today: +(c.dc_emissions_mt || 0).toFixed(2),
    plan: +((c.power_mw_2030 * 8760 / 1e6) * c.electricity_carbon_intensity_gco2eq_per_kwh / 1000).toFixed(2),
  })).sort((a, b) => b.plan - a.plan).slice(0, 8), [countries]);

  return (
    <div>
      {view === "mix" && (<>
<h3 className="chart-title">How clean is the electricity? Generation mix by country</h3>
      <p className="muted">Countries are ordered by planned 2030 data center power, largest first.</p>
      <div className="chart-wrap" style={{ height: 520 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mix} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
            <CartesianGrid stroke={GRID} strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} stroke={AXIS} tickFormatter={(v) => `${v}%`} />
            <YAxis type="category" dataKey="country" stroke={AXIS} width={150} interval={0} />
            <Tooltip contentStyle={TT} formatter={(v) => `${v.toFixed(0)}%`} cursor={{ fill: "var(--hover)" }} />
            <Legend />
            <Bar dataKey="Renewables" stackId="m" fill="var(--c4)" isAnimationActive={false} />
            <Bar dataKey="Other low-carbon" stackId="m" fill="var(--c3)" isAnimationActive={false} />
            <Bar dataKey="Fossil fuels" stackId="m" fill="var(--c2)" isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      </>)}
      {view === "co2" && (<>
<h3 className="chart-title">Estimated CO₂ from data center electricity (million tonnes a year)</h3>
      <p className="muted">Today vs the 2030 plans, if each country's grid mix stayed as it is now. Upper bounds at full load; top 8 countries shown.</p>
      <div className="chart-wrap" style={{ height: 420 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={emissions} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
            <CartesianGrid stroke={GRID} strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" stroke={AXIS} />
            <YAxis type="category" dataKey="country" stroke={AXIS} width={150} interval={0} />
            <Tooltip contentStyle={TT} formatter={(v) => `${v} Mt CO₂`} cursor={{ fill: "var(--hover)" }} />
            <Legend />
            <Bar name="Today" dataKey="today" fill="var(--c1)" radius={[0, 4, 4, 0]} isAnimationActive={false} />
            <Bar name="2030 plans (today's grid mix)" dataKey="plan" fill="var(--c3)" radius={[0, 4, 4, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      </>)}
    </div>
  );
}
