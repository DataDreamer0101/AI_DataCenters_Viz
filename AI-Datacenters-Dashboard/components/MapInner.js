"use client";
import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const num = (v) => Math.round(v).toLocaleString("en-US");

// Default: OpenStreetMap tiles (free, no key), darkened with CSS.
// Optional: put NEXT_PUBLIC_CARTO_KEY=your_key in .env.local to use CARTO's dark basemap instead.
const CARTO_KEY = process.env.NEXT_PUBLIC_CARTO_KEY;
const TILE_URL = CARTO_KEY
  ? `https://basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}.png?key=${CARTO_KEY}`
  : "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION = CARTO_KEY
  ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attribution">CARTO</a>'
  : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function Focus({ focus, refs }) {
  const map = useMap();
  useEffect(() => {
    if (!focus) return;
    map.flyTo([focus.lat, focus.lon], 7, { duration: 1.2 });
    const t = setTimeout(() => refs.current[focus.id]?.openPopup(), 1500);
    return () => clearTimeout(t);
  }, [focus, map, refs]);
  return null;
}

export default function MapInner({ points, year, focus }) {
  const refs = useRef({});
  return (
    <MapContainer center={[30, 10]} zoom={2} minZoom={2} maxZoom={10} scrollWheelZoom={false} worldCopyJump className="leaflet-box osm-dark">
      <TileLayer attribution={ATTRIBUTION} url={TILE_URL} maxZoom={19} referrerPolicy="strict-origin-when-cross-origin" />
      {points.map((p) => {
        const color = p.approx ? "var(--c3)" : "var(--c1)";
        return (
          <CircleMarker key={p.id} ref={(l) => { if (l) refs.current[p.id] = l; }} center={[p.lat, p.lon]} radius={p.radius}
            pathOptions={{ color, fillColor: color, fillOpacity: 0.45, weight: p.approx ? 2 : 1, dashArray: p.approx ? "4 3" : undefined }}>
            <Popup>
              <strong>{p.name}</strong>
              <div>{p.owner} · {p.country}</div>
              <div>{num(p.power)} MW in {year}</div>
              {p.h100e ? <div>{num(p.h100e)} H100e</div> : null}
              {p.users?.length ? <div>Users: {p.users.join(", ")}</div> : null}
              {p.chip_types ? <div>Chips: {p.chip_types.replace(/,\s*/g, ", ")}</div> : null}
              {p.approx ? <div className="approx">Approximate location</div> : null}
            </Popup>
          </CircleMarker>
        );
      })}
      <Focus focus={focus} refs={refs} />
    </MapContainer>
  );
}
