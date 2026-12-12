// Gathers every designer file in content/designers into site/designers.json.
// Netlify runs this automatically on every publish (see netlify.toml).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, basename } from "node:path";

const dir = "content/designers";
const out = [];

for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  let d;
  try {
    d = JSON.parse(readFileSync(join(dir, file), "utf8"));
  } catch (e) {
    console.warn(`Skipping ${file}: ${e.message}`);
    continue;
  }
  if (d.published === false || !d.name) continue;
  const cover = d.cover || d.photo || "";
  const photo = d.photo || d.cover || "";
  out.push({
    id: basename(file, ".json"),
    name: String(d.name).trim(),
    cats: Array.isArray(d.categories) ? d.categories : d.categories ? [d.categories] : [],
    city: d.city || "",
    bio: d.bio || "",
    web: d.website || "",
    ig: d.instagram || "",
    thumb: cover.replace(/^\//, ""),
    photo: photo.replace(/^\//, ""),
    awards: Array.isArray(d.awards) ? d.awards.map(String) : [],
  });
}

writeFileSync("site/designers.json", JSON.stringify(out));
console.log(`Built site/designers.json with ${out.length} designers`);
