import { getData } from "../lib/data";
import Hero from "../components/Hero";
import DataCheck from "../components/DataCheck";

export default async function Home() {
  const data = await getData();
  return (
    <main>
      <Hero meta={data.meta} />
      <DataCheck data={data} />
    </main>
  );
}
