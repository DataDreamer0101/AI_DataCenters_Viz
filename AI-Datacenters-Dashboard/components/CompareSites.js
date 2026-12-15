"use client";
import { useState, useMemo } from "react";

const num = (v) => Math.round(v || 0).toLocaleString("en-US");
const ROWS = [
  { label: "Owner", get: (s) => s.owner },
  { label: "Country", get: (s) => s.country },
  { label: "Status", get: (s) => (s.is_active ? "Operating" : "Planned or under construction") },
  { label: "Power today", get: (s) => `${num(s.power_mw)} MW`, val: (s) => s.power_mw },
  { label: "Planned power, 2030", get: (s) => `${num(s.power_by_year["2030"])} MW`, val: (s) => s.power_by_year["2030"] || 0 },
  { label: "Compute today", get: (s) => `${num(s.h100e)} H100e`, val: (s) => s.h100e },
  { label: "Planned compute, 2030", get: (s) => `${num(s.h100e_by_year["2030"])} H100e`, val: (s) => s.h100e_by_year["2030"] || 0 },
  { label: "Capital cost", get: (s) => (s.capex_bn ? `$${s.capex_bn.toFixed(1)} billion` : "not listed") },
  { label: "MW per 1,000 H100e", get: (s) => (s.h100e > 0 ? (s.power_mw / (s.h100e / 1000)).toFixed(2) : "not available") },
  { label: "Chips", get: (s) => (s.chip_types || "not listed").replace(/,\s*/g, ", ") },
  { label: "Users", get: (s) => (s.users?.length ? s.users.join(", ") : "not listed") },
  { label: "Location", get: (s) => (s.approx_location ? "Approximate" : "From street address") },
];

export default function CompareSites({ sites }) {
  const sorted = useMemo(() => [...sites].sort((a, b) => a.name.localeCompare(b.name)), [sites]);
  const top = useMemo(() => [...sites].sort((a, b) => b.power_mw - a.power_mw), [sites]);
  const [a, setA] = useState(top[0].name);
  const [b, setB] = useState(top[1].name);
  const A = sites.find((s) => s.name === a), B = sites.find((s) => s.name === b);

  return (
    <div>
      <h3 className="chart-title">Compare two facilities</h3>
      <div className="compare">
        <div className="cmp-row cmp-head">
          <span />
          {[[a, setA, "var(--c1)"], [b, setB, "var(--c3)"]].map(([val, set, color], i) => (
            <select key={i} value={val} onChange={(e) => set(e.target.value)} style={{ borderColor: color }} aria-label={`Facility ${i + 1}`}>
              {sorted.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          ))}
        </div>
        {ROWS.map((r) => {
          const va = r.val?.(A), vb = r.val?.(B), max = Math.max(va || 0, vb || 0) || 1;
          return (
            <div className="cmp-row" key={r.label}>
              <span className="cmp-label">{r.label}</span>
              <div>{r.get(A)}{r.val && <div className="cmp-bar" style={{ width: `${(va / max) * 100}%`, background: "var(--c1)" }} />}</div>
              <div>{r.get(B)}{r.val && <div className="cmp-bar" style={{ width: `${(vb / max) * 100}%`, background: "var(--c3)" }} />}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
