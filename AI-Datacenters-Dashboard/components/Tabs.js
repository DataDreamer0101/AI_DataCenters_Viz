"use client";
import { useState } from "react";

// Shows one view at a time so a section never stacks several big charts.
export default function Tabs({ tabs }) {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active) || tabs[0];
  return (
    <div className="tabs-wrap">
      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={t.id === active} className={t.id === active ? "on" : ""} onClick={() => setActive(t.id)}>{t.label}</button>
        ))}
      </div>
      <div className="tab-panel" key={current.id}>{current.content}</div>
    </div>
  );
}
