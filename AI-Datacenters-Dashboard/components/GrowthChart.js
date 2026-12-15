"use client";
import { useState, useMemo } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const METRICS = {
  power_mw: { label: "Power (MW)", tick: (v) => v.toLocaleString("en-US"), full: (v) => `${Math.round(v).toLocaleString("en-US")} MW` },
  h100e: { label: "Compute (H100 equivalents)", tick: (v) => `${v / 1e6}M`, full: (v) => `${(v / 1e6).toFixed(1)}M H100e` },
};

function Tip({ active, payload, metric }) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  const projected = row.hist == null;
  return (
    <div className="tip">
      <strong>{row.year}</strong>
      <div>{METRICS[metric].full(projected ? row.proj : row.hist)}</div>
      <div className="muted">{projected ? "Projected from announced projects" : "Historical"}</div>
    </div>
  );
}

export default function GrowthChart({ yearly }) {
  const [metric, setMetric] = useState("power_mw");
  const data = useMemo(() => {
    const lastHist = Math.max(...yearly.filter((d) => !d.is_projected).map((d) => d.year));
    return yearly.map((d) => ({
      year: d.year,
      hist: d.is_projected ? null : d[metric],
      proj: d.is_projected || d.year === lastHist ? d[metric] : null, // overlap one year so the lines join
    }));
  }, [yearly, metric]);

  return (
    <div>
      <div className="toggle">
        {Object.entries(METRICS).map(([key, m]) => (
          <button key={key} className={metric === key ? "on" : ""} onClick={() => setMetric(key)}>{m.label}</button>
        ))}
      </div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
            <CartesianGrid stroke="var(--grid)" strokeDasharray="3 3" />
            <XAxis dataKey="year" stroke="var(--axis)" />
            <YAxis stroke="var(--axis)" tickFormatter={METRICS[metric].tick} width={70} />
            <Tooltip content={<Tip metric={metric} />} />
            <Area dataKey="proj" stroke="var(--c3)" strokeDasharray="6 4" fill="var(--c3)" fillOpacity={0.12} connectNulls={false} isAnimationActive={false} />
            <Area dataKey="hist" stroke="var(--c1)" strokeWidth={3} fill="var(--c1)" fillOpacity={0.3} connectNulls={false} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="legend"><span className="dot" style={{ background: "var(--c1)" }} /> Historical <span className="dot" style={{ background: "var(--c3)" }} /> Projected (announced projects)</p>
    </div>
  );
}
