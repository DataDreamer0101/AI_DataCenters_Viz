"use client";
import { useState, useMemo } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from "recharts";

const METRICS = {
  n_centers: { label: "Number of sites", short: "number of sites", tick: (v) => v, full: (v) => `${v} sites` },
  h100e: { label: "Compute (H100e)", short: "compute", tick: (v) => `${(v / 1e6).toFixed(1)}M`, full: (v) => `${(v / 1e6).toFixed(2)}M H100e` },
  power_mw: { label: "Power (MW)", short: "power", tick: (v) => v.toLocaleString("en-US"), full: (v) => `${Math.round(v).toLocaleString("en-US")} MW` },
};

function Tip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const o = payload[0].payload;
  return (
    <div className="tip">
      <strong>{o.owner_clean}</strong>
      <div>{o.n_centers} sites</div>
      <div>{METRICS.h100e.full(o.h100e)}</div>
      <div>{METRICS.power_mw.full(o.power_mw)}</div>
    </div>
  );
}

export default function Leaderboard({ owners, unknownSites }) {
  const [metric, setMetric] = useState("h100e");
  const [hover, setHover] = useState(null);
  const data = useMemo(() => [...owners].sort((a, b) => b[metric] - a[metric]).slice(0, 10), [owners, metric]);

  return (
    <div>
      <div className="toggle">
        {Object.entries(METRICS).map(([key, m]) => (
          <button key={key} className={metric === key ? "on" : ""} onClick={() => setMetric(key)}>{m.label}</button>
        ))}
      </div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
            onMouseLeave={() => setHover(null)}>
            <CartesianGrid stroke="#22305a" strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" stroke="#93a0c4" tickFormatter={METRICS[metric].tick} />
            <YAxis type="category" dataKey="owner_clean" stroke="#93a0c4" width={130} interval={0} />
            <Tooltip content={<Tip />} cursor={{ fill: "#ffffff10" }} />
            <Bar dataKey={metric} radius={[0, 6, 6, 0]} isAnimationActive={false} onMouseEnter={(_, i) => setHover(i)}>
              {data.map((d, i) => (
                <Cell key={d.owner_clean} fill={i === 0 ? "#f72585" : "#4cc9f0"} fillOpacity={hover === null || hover === i ? 1 : 0.5} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="legend">Top 10 owners by {METRICS[metric].short}. {unknownSites} sites with no listed owner are not included.</p>
    </div>
  );
}
