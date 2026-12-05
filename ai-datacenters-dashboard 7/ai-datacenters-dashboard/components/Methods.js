export default function Methods({ notes }) {
  return (
    <section className="section" id="methods">
      <h2>Data and method notes</h2>
      <div className="two-col notes">
        <div className="note-card">
          <h3>Sources</h3>
          <ul>
            <li><b>Epoch AI</b>, AI data center dataset: sites, power, compute, timelines, chips and cooling equipment (epoch.ai).</li>
            <li><b>Our World in Data</b>, energy dataset: electricity demand, carbon intensity and renewables share by country (ourworldindata.org).</li>
          </ul>
          <h3>Terms</h3>
          <ul>
            <li><b>H100e</b> expresses compute relative to one Nvidia H100 chip.</li>
            <li>Power and compute by year use the latest known value at 31 December of each year, so the map and charts can differ from the headline "today" figures, which use the dataset's current values.</li>
          </ul>
        </div>
        <div className="note-card">
          <h3>Read these before quoting numbers</h3>
          <ul>{notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
