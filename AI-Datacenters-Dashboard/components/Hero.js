import CountUp from "./CountUp";

export default function Hero({ meta }) {
  const stats = [
    { label: "AI data centers tracked", value: meta.total_sites, suffix: "" },
    { label: "Power capacity today", value: meta.current_power_mw, suffix: " MW" },
    { label: "Planned power by 2030", value: meta.power_mw_2030, suffix: " MW" },
    { label: "Compute today (H100 equivalents)", value: meta.current_h100e, suffix: "" },
  ];
  return (
    <header className="hero">
      <p className="eyebrow">DS 360 · Data Visualization</p>
      <h1>The Rise of AI Data Centers</h1>
      <p className="subtitle">Compute, energy and environmental impact of the infrastructure behind modern AI.</p>
      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-value"><CountUp value={s.value} suffix={s.suffix} /></div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </header>
  );
}
