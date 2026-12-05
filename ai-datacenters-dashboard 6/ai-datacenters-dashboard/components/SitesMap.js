"use client";
import { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";

const MapInner = dynamic(() => import("./MapInner"), { ssr: false, loading: () => <div className="map-loading">Loading map…</div> });
const num = (v) => Math.round(v).toLocaleString("en-US");

export default function SitesMap({ sites }) {
  const years = useMemo(() => Object.keys(sites[0].power_by_year).map(Number).sort((a, b) => a - b), [sites]);
  const [year, setYear] = useState(2026);
  const [country, setCountry] = useState("All");
  const [playing, setPlaying] = useState(false);
  const countries = useMemo(() => ["All", ...[...new Set(sites.map((s) => s.country))].sort()], [sites]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setYear((y) => { if (y >= years[years.length - 1]) { setPlaying(false); return y; } return y + 1; }), 900);
    return () => clearInterval(id);
  }, [playing, years]);

  const points = useMemo(() => sites
    .filter((s) => s.lat != null && (country === "All" || s.country === country))
    .map((s) => ({ ...s, power: s.power_by_year[year] || 0, h100e: s.h100e_by_year[year] || 0, approx: s.approx_location }))
    .filter((s) => s.power > 0)
    .map((s) => ({ ...s, radius: 4 + Math.sqrt(s.power) * 0.5 }))
    .sort((a, b) => b.power - a.power), [sites, year, country]);

  const total = points.reduce((t, p) => t + p.power, 0);

  return (
    <div>
      <div className="map-controls">
        <button className="play" onClick={() => { if (year >= years[years.length - 1]) setYear(years[0]); setPlaying(!playing); }}>{playing ? "Pause" : "Play"}</button>
        <input type="range" min={years[0]} max={years[years.length - 1]} value={year} onChange={(e) => { setPlaying(false); setYear(Number(e.target.value)); }} aria-label="Year" />
        <span className="year">{year}</span>
        <select value={country} onChange={(e) => setCountry(e.target.value)} aria-label="Country">
          {countries.map((c) => <option key={c} value={c}>{c === "All" ? "All countries" : c}</option>)}
        </select>
      </div>
      <p className="map-summary"><b>{points.length}</b> sites with power in {year} · <b>{num(total)} MW</b> total{year > 2025 ? " (planned from announced projects)" : ""}</p>
      <div className="map-box"><MapInner points={points} year={year} /></div>
      <p className="legend"><span className="dot" style={{ background: "#4cc9f0" }} /> Located from street address <span className="dot" style={{ background: "#ffb703" }} /> Approximate location · circle size = power</p>
    </div>
  );
}
