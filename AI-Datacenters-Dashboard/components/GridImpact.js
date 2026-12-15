"use client";
import { useMemo } from "react";
import {
  ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter, XAxis, YAxis, ZAxis,
  Tooltip, CartesianGrid, Legend, LabelList,
} from "recharts";

const pct = (v) => `${v < 1 ? v.toFixed(2) : v.toFixed(1)}%`;
const mw = (v) => `${Math.round(v).toLocaleString("en-US")} MW`;

function ShareTip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const c = payload[0].payload;
  return (
    <div className="tip">
      <strong>{c.country}</strong>
      <div>Today: {pct(c.share_of_demand_pct)} ({mw(c.power_mw)})</div>
      <div>2030 plans: {pct(c.share_of_demand_2030_pct)} ({mw(c.power_mw_2030)})</div>
      <div className="muted">National demand: {Math.round(c.electricity_demand_twh)} TWh/yr</div>
    </div>
  );
}

function BubbleTip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const c = payload[0].payload;
  return (
    <div className="tip">
      <strong>{c.country}</strong>
      <div>2030 share of demand: {pct(c.share_of_demand_2030_pct)}</div>
      <div>Grid carbon intensity: {Math.round(c.electricity_carbon_intensity_gco2eq_per_kwh)} gCO₂/kWh</div>
      <div>Renewables: {Math.round(c.renewables_electricity_share_pct)}% of electricity</div>
      <div className="muted">Planned: {mw(c.power_mw_2030)}</div>
    </div>
  );
}

export default function GridImpact({ countries, view = "share" }) {
  const bySharePlan = useMemo(
    () => [...countries].sort((a, b) => b.share_of_demand_2030_pct - a.share_of_demand_2030_pct),
    [countries]
  );

  return (
    <div>
      {view === "share" && (<>
<h3 className="chart-title">Share of national electricity demand: today vs 2030 plans</h3>
      <div className="chart-wrap" style={{ height: 560 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={bySharePlan} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
            <CartesianGrid stroke="var(--grid)" strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" stroke="var(--axis)" tickFormatter={(v) => `${v}%`} />
            <YAxis type="category" dataKey="country" stroke="var(--axis)" width={150} interval={0} />
            <Tooltip content={<ShareTip />} cursor={{ fill: "var(--hover)" }} />
            <Legend />
            <Bar name="Today" dataKey="share_of_demand_pct" fill="var(--c1)" radius={[0, 4, 4, 0]} isAnimationActive={false} />
            <Bar name="2030 plans" dataKey="share_of_demand_2030_pct" fill="var(--c3)" radius={[0, 4, 4, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      </>)}
      {view === "bubble" && (<>
<h3 className="chart-title">Where heavy demand meets a dirtier grid</h3>
      <p className="muted">Bubble size is planned 2030 power. Countries toward the top right add the most demand on the most carbon-intensive grids.</p>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 40, left: 10, bottom: 25 }}>
            <CartesianGrid stroke="var(--grid)" strokeDasharray="3 3" />
            <XAxis type="number" dataKey="electricity_carbon_intensity_gco2eq_per_kwh" name="Carbon intensity" stroke="var(--axis)"
              domain={[0, 750]} ticks={[0, 150, 300, 450, 600, 750]}
              label={{ value: "Grid carbon intensity (gCO₂ per kWh)", position: "insideBottom", offset: -12, fill: "var(--axis)" }} />
            <YAxis type="number" dataKey="share_of_demand_2030_pct" name="2030 share" scale="log" stroke="var(--axis)" width={70}
              domain={[0.05, 15]} allowDataOverflow ticks={[0.1, 1, 10]} tickFormatter={(v) => `${v}%`}
              label={{ value: "2030 share", angle: -90, position: "insideLeft", offset: 0, fill: "var(--axis)" }} />
            <ZAxis type="number" dataKey="power_mw_2030" range={[70, 1100]} />
            <Tooltip content={<BubbleTip />} cursor={{ strokeDasharray: "3 3" }} />
            <Scatter data={countries} fill="var(--c2)" fillOpacity={0.75} stroke="var(--c2)" isAnimationActive={false}>
              <LabelList dataKey="country" position="top" style={{ fill: "var(--text)", fontSize: 11 }} />
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      </>)}
    </div>
  );
}
