"use client";
import { useState, useEffect, useRef } from "react";

const esc = (v) => {
  if (v == null) return "";
  if (Array.isArray(v)) v = v.join("; ");
  if (typeof v === "object") v = JSON.stringify(v);
  v = String(v);
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
};
const toCsv = (rows) => {
  const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
};

// One small menu per section instead of a row of buttons
export default function DownloadButton({ files }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  const save = (f) => {
    const url = URL.createObjectURL(new Blob(["\ufeff" + toCsv(f.rows)], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = f.filename;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    setOpen(false);
  };
  return (
    <div className="dl" ref={ref}>
      <button className="dl-btn" onClick={() => setOpen(!open)} aria-expanded={open}>↓ Data (CSV)</button>
      {open && <ul className="dl-menu">{files.map((f) => <li key={f.filename}><button onClick={() => save(f)}>{f.label}</button></li>)}</ul>}
    </div>
  );
}
