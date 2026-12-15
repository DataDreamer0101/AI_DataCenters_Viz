"use client";
import { useMemo } from "react";
import {
  ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter, XAxis, YAxis, ZAxis,
  Tooltip, CartesianGrid, Legend, LabelList,
} from "recharts";

const COLORS = { Nvidia: "var(--c4)", Google: "var(--c1)", Amazon: "var(--c3)", Huawei: "var(--c2)", AMD: "var(--c5)", Cambricon: "var(--c6)" };
const AXIS = "var(--axis)", GRID = "var(--grid)";
const num = (v) => Math.round(v).toLocaleString("en-US");

function ChipTip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const c = payload[0].payload;
  return (
    <div className="tip">
      <strong>{c.chip}</strong>
      <div className="muted">{c.designer}</div>
      <div>{c.h100e_per_chip.toFixed(2)}× an H100 in compute</div>
      <div>{num(c.tdp_w)} W power draw</div>
      {c.cost_per_chip ? <div>~${num(c.cost_per_chip)} per chip</div> : null}
    </div>
  );
}

export default function ChipsCooling({ chips, cooling, view = "chips" }) {
  const { mixData, designers } = useMemo(() => {
    const byYear = {};
    const set = new Set();
    chips.mix_by_year.forEach((r) => {
      byYear[r.year] = byYear[r.year] || { year: r.year };
      byYear[r.year][r.designer] = r.units;
      set.add(r.designer);
    });
    return { mixData: Object.values(byYear).sort((a, b) => a.year - b.year), designers: [...set] };
  }, [chips]);

  const specsByDesigner = useMemo(() => {
    const g = {};
    chips.specs.filter((s) => s.tdp_w && s.h100e_per_chip).forEach((s) => { (g[s.designer] = g[s.designer] || []).push(s); });
    return g;
  }, [chips]);

  return (
    <div>
      {view === "chips" && (<>
<h3 className="chart-title">Chips in operation or planned, by designer (year-end)</h3>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mixData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
            <CartesianGrid stroke={GRID} strokeDasharray="3 3" />
            <XAxis dataKey="year" stroke={AXIS} />
            <YAxis stroke={AXIS} width={60} tickFormatter={(v) => `${v / 1e6}M`} />
            <Tooltip formatter={(v, n) => [num(v), n]} contentStyle={{ background: "var(--tipbg)", border: "1px solid var(--grid)" }} cursor={{ fill: "var(--hover)" }} />
            <Legend />
            {designers.map((d) => (
              <Bar key={d} dataKey={d} stackId="a" fill={COLORS[d] || "#888"} isAnimationActive={false} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      </>)}
      {view === "power" && (<>
<h3 className="chart-title">Each chip generation: more compute, more power</h3>
      <p className="muted">Compute per chip is measured in H100 equivalents (log scale). Hover a dot for the chip.</p>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 30, left: 10, bottom: 25 }}>
            <CartesianGrid stroke={GRID} strokeDasharray="3 3" />
            <XAxis type="number" dataKey="tdp_w" stroke={AXIS} domain={[0, 2500]} ticks={[0, 500, 1000, 1500, 2000, 2500]}
              label={{ value: "Power draw per chip (watts)", position: "insideBottom", offset: -12, fill: AXIS }} />
            <YAxis type="number" dataKey="h100e_per_chip" scale="log" stroke={AXIS} width={60}
              domain={[0.05, 12]} allowDataOverflow ticks={[0.1, 1, 10]} tickFormatter={(v) => `${v}×`}
              label={{ value: "Compute", angle: -90, position: "insideLeft", fill: AXIS }} />
            <ZAxis range={[80, 80]} />
            <Tooltip content={<ChipTip />} cursor={{ strokeDasharray: "3 3" }} />
            <Legend verticalAlign="top" />
            {Object.entries(specsByDesigner).map(([d, pts]) => (
              <Scatter key={d} name={d} data={pts} fill={COLORS[d] || "#888"} isAnimationActive={false} />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      </>)}
      {view === "cooling" && (<>
<h3 className="chart-title">Cooling equipment</h3>
      <p className="muted">These come from manufacturer catalogs of equipment used in data centers. They show what cooling hardware exists, not what each site uses.</p>
      <div className="two-col">
        <div className="chart-wrap" style={{ height: 320 }}>
          <div className="mini-title">Chiller capacity by type (kW)</div>
          <ResponsiveContainer width="100%" height="88%">
            <BarChart data={cooling.chillers_by_type} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid stroke={GRID} strokeDasharray="3 3" />
              <XAxis dataKey="type" stroke={AXIS} />
              <YAxis stroke={AXIS} width={60} tickFormatter={(v) => num(v)} />
              <Tooltip contentStyle={{ background: "var(--tipbg)", border: "1px solid var(--grid)" }} formatter={(v) => `${num(v)} kW`} cursor={{ fill: "var(--hover)" }} />
              <Legend />
              <Bar name="Median model" dataKey="median_kw" fill="var(--c1)" isAnimationActive={false} />
              <Bar name="Largest model" dataKey="max_kw" fill="var(--c3)" isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-wrap" style={{ height: 320 }}>
          <div className="mini-title">Cooling tower models by manufacturer</div>
          <ResponsiveContainer width="100%" height="88%">
            <BarChart data={cooling.tower_manufacturers} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 0 }}>
              <CartesianGrid stroke={GRID} strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" stroke={AXIS} domain={[0, 400]} ticks={[0, 100, 200, 300, 400]} />
              <YAxis type="category" dataKey="manufacturer" stroke={AXIS} width={150} interval={0} />
              <Tooltip contentStyle={{ background: "var(--tipbg)", border: "1px solid var(--grid)" }} cursor={{ fill: "var(--hover)" }} />
              <Bar dataKey="models" fill="var(--c5)" radius={[0, 4, 4, 0]} isAnimationActive={false}>
                <LabelList dataKey="models" position="right" style={{ fill: "var(--text)", fontSize: 11 }} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      </>)}
      {view === "water" && (<>
<h3 className="chart-title">Reported peak water use, top 10 sites</h3>
      <p className="muted">Water use is reported for only a minority of sites, so this is a partial picture (million gallons per day).</p>
      <div className="chart-wrap" style={{ height: 380 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={cooling.water_top} layout="vertical" margin={{ top: 5, right: 40, left: 10, bottom: 5 }}>
            <CartesianGrid stroke={GRID} strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" stroke={AXIS} />
            <YAxis type="category" dataKey="data_center" stroke={AXIS} width={210} interval={0} />
            <Tooltip contentStyle={{ background: "var(--tipbg)", border: "1px solid var(--grid)" }} formatter={(v) => `${v} MGD`} cursor={{ fill: "var(--hover)" }} />
            <Bar dataKey="water_mgd" fill="var(--c1)" radius={[0, 4, 4, 0]} isAnimationActive={false}>
              <LabelList dataKey="water_mgd" position="right" style={{ fill: "var(--text)", fontSize: 11 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      </>)}
    </div>
  );
}
