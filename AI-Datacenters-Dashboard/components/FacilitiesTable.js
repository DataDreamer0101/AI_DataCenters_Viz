"use client";
import { useState, useMemo } from "react";

const num = (v) => Math.round(v || 0).toLocaleString("en-US");

export default function FacilitiesTable({ sites }) {
  const [mode, setMode] = useState("2030");
  const rows = useMemo(() => [...sites]
    .map((s) => ({ ...s, p2030: s.power_by_year["2030"] || 0 }))
    .sort((a, b) => (mode === "2030" ? b.p2030 - a.p2030 : b.power_mw - a.power_mw)).slice(0, 10), [sites, mode]);
  return (
    <div>
      <h3 className="chart-title">Largest facilities</h3>
      <div className="toggle">
        <button className={mode === "2030" ? "on" : ""} onClick={() => setMode("2030")}>By planned 2030 power</button>
        <button className={mode === "now" ? "on" : ""} onClick={() => setMode("now")}>By power today</button>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>#</th><th>Site</th><th>Owner</th><th>Country</th><th>Today (MW)</th><th>2030 plan (MW)</th><th>Compute today (H100e)</th></tr></thead>
          <tbody>
            {rows.map((s, i) => (
              <tr key={s.id}><td>{i + 1}</td><td>{s.name}</td><td>{s.owner}</td><td>{s.country}</td><td>{num(s.power_mw)}</td><td>{num(s.p2030)}</td><td>{num(s.h100e)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
