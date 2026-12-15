"use client";
import { useState } from "react";
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, CartesianGrid, ReferenceLine } from "recharts";

const fmtK = (v) => (v >= 1e6 ? `${v / 1e6}M` : v >= 1e3 ? `${v / 1e3}k` : v);

function Tip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="tip">
      <strong>{p.name}</strong>
      <div className="muted">{p.owner} · {p.country}</div>
      <div>{Math.round(p.h100e).toLocaleString("en-US")} H100e</div>
      <div>{p.power_mw.toLocaleString("en-US")} MW</div>
    </div>
  );
}

export default function ScatterSection({ scatter }) {
  const [log, setLog] = useState(true);
  const { points, stats } = scatter;
  const slope = stats.mw_per_1k_h100e_slope / 1000; // MW per H100e
  const scale = log ? "log" : "linear";

  return (
    <div>
      <div className="toggle">
        <button className={log ? "on" : ""} onClick={() => setLog(true)}>Log scale</button>
        <button className={!log ? "on" : ""} onClick={() => setLog(false)}>Linear scale</button>
      </div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
            <CartesianGrid stroke="var(--grid)" strokeDasharray="3 3" />
            <XAxis type="number" dataKey="h100e" name="Compute" scale={scale} stroke="var(--axis)" tickFormatter={fmtK}
              domain={log ? [5000, 2000000] : [0, 1500000]} allowDataOverflow
              ticks={log ? [10000, 100000, 1000000] : [0, 500000, 1000000, 1500000]}
              label={{ value: "Compute (H100 equivalents)", position: "insideBottom", offset: -10, fill: "var(--axis)" }} />
            <YAxis type="number" dataKey="power_mw" name="Power" scale={scale} stroke="var(--axis)" width={60}
              domain={log ? [4, 2000] : [0, 1300]} allowDataOverflow
              ticks={log ? [10, 100, 1000] : [0, 400, 800, 1200]}
              label={{ value: "Power (MW)", angle: -90, position: "insideLeft", fill: "var(--axis)" }} />
            <ZAxis range={[60, 60]} />
            <Tooltip content={<Tip />} cursor={{ strokeDasharray: "3 3" }} />
            {!log && <ReferenceLine segment={[{ x: 0, y: stats.intercept_mw }, { x: 1.5e6, y: stats.intercept_mw + slope * 1.5e6 }]} stroke="var(--c2)" strokeDasharray="6 4" />}
            <Scatter data={points} fill="var(--c1)" fillOpacity={0.9} isAnimationActive={false} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="facts">
        <div><b>{stats.pearson}</b><span>Pearson correlation</span></div>
        <div><b>{stats.r2}</b><span>R² of linear fit</span></div>
        <div><b>~{stats.mw_per_1k_h100e_slope.toFixed(2)} MW</b><span>per 1,000 H100e</span></div>
      </div>
    </div>
  );
}
