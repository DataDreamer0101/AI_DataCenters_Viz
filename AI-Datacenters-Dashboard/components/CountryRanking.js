"use client";
import { useState, useMemo } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LabelList } from "recharts";

const METRICS = {
  n_centers: { label: "Number of sites", fmt: (v) => v },
  power_mw: { label: "Power today (MW)", fmt: (v) => Math.round(v).toLocaleString("en-US") },
  power_mw_2030: { label: "Planned power 2030 (MW)", fmt: (v) => Math.round(v).toLocaleString("en-US") },
};

export default function CountryRanking({ countries }) {
  const [metric, setMetric] = useState("power_mw_2030");
  const data = useMemo(() => [...countries].sort((a, b) => b[metric] - a[metric]), [countries, metric]);
  return (
    <div>
      <h3 className="chart-title">Ranking by country</h3>
      <div className="toggle">
        {Object.entries(METRICS).map(([k, m]) => <button key={k} className={metric === k ? "on" : ""} onClick={() => setMetric(k)}>{m.label}</button>)}
      </div>
      <div className="chart-wrap" style={{ height: 520 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 60, left: 10, bottom: 5 }}>
            <CartesianGrid stroke="var(--grid)" strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" stroke="var(--axis)" />
            <YAxis type="category" dataKey="country" stroke="var(--axis)" width={150} interval={0} />
            <Tooltip contentStyle={{ background: "var(--tipbg)", border: "1px solid var(--grid)" }} formatter={(v) => METRICS[metric].fmt(v)} cursor={{ fill: "var(--hover)" }} />
            <Bar dataKey={metric} fill="var(--c1)" radius={[0, 4, 4, 0]} isAnimationActive={false}>
              <LabelList dataKey={metric} position="right" formatter={METRICS[metric].fmt} style={{ fill: "var(--text)", fontSize: 11 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
