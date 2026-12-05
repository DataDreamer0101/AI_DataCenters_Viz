"use client";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const num = (v) => Math.round(v).toLocaleString("en-US");

export default function MapInner({ points, year }) {
  return (
    <MapContainer center={[30, 10]} zoom={2} minZoom={2} maxZoom={10} scrollWheelZoom={false} worldCopyJump className="leaflet-box">
      <TileLayer attribution="&copy; OpenStreetMap contributors &copy; CARTO" url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
      {points.map((p) => {
        const color = p.approx ? "#ffb703" : "#4cc9f0";
        return (
          <CircleMarker key={p.id} center={[p.lat, p.lon]} radius={p.radius}
            pathOptions={{ color, fillColor: color, fillOpacity: 0.45, weight: p.approx ? 2 : 1, dashArray: p.approx ? "4 3" : undefined }}>
            <Popup>
              <strong>{p.name}</strong>
              <div>{p.owner} · {p.country}</div>
              <div>{num(p.power)} MW in {year}</div>
              {p.h100e ? <div>{num(p.h100e)} H100e</div> : null}
              {p.users?.length ? <div>Users: {p.users.join(", ")}</div> : null}
              {p.chip_types ? <div>Chips: {p.chip_types}</div> : null}
              {p.approx ? <div className="approx">Approximate location</div> : null}
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
