const LINKS = [["growth", "Growth"], ["compute-power", "Compute vs power"], ["owners", "Owners"], ["map", "Map"], ["grid", "Grid impact"], ["chips", "Chips & cooling"], ["methods", "Methods"]];
export default function Nav() {
  return (
    <nav className="nav">
      <a className="brand" href="#top">AI Data Centers</a>
      <div className="links">{LINKS.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
    </nav>
  );
}
