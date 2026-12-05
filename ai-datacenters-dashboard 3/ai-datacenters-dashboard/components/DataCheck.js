// Temporary Stage 2 panel: confirms every data file loaded. Remove once the real sections exist.
export default function DataCheck({ data }) {
  const size = (v) => (Array.isArray(v) ? `${v.length} records` : `${Object.keys(v).length} fields`);
  return (
    <section className="section">
      <h2>Data check</h2>
      <p className="muted">Every file below loaded from <code>public/data</code>. This panel is temporary.</p>
      <ul className="check">
        {Object.entries(data).map(([name, value]) => (
          <li key={name}><span>{name}.json</span><span>{size(value)}</span></li>
        ))}
      </ul>
    </section>
  );
}
