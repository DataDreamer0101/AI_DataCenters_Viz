"use client";
import { useEffect, useState } from "react";

// Animates a number from 0 to `value` once the page loads
export default function CountUp({ value, duration = 1600, suffix = "" }) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    setShown(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return <>{shown.toLocaleString("en-US")}{suffix}</>;
}
