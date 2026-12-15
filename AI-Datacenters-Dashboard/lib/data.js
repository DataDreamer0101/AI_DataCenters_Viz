import fs from "node:fs/promises";
import path from "node:path";

// One JSON file per dashboard section (created by the Colab notebook, stored in public/data)
const FILES = ["meta", "world", "sites", "yearly", "scatter", "owners", "countries", "chips", "cooling"];

export async function getData() {
  const entries = await Promise.all(
    FILES.map(async (name) => {
      const raw = await fs.readFile(path.join(process.cwd(), "public", "data", `${name}.json`), "utf8");
      return [name, JSON.parse(raw)];
    })
  );
  return Object.fromEntries(entries);
}
