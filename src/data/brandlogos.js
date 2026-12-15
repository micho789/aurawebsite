const files = import.meta.glob("../assets/brands/*.{png,jpg,jpeg,svg,webp,avif}", { eager: true });

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const logos = Object.entries(files).map(([path, mod]) => ({
  name: norm(path.split("/").pop().replace(/\.[^.]+$/, "")),
  url: mod.default ?? mod,
}));

const aliases = {
  dkhoonalemarita: ["dkhoon", "dukhoon", "dkhoonalemarat", "dkhoonalemarati", "dkhoonalemarats", "dkhoonemarati"],
  matchhomie: ["homie", "match"],
  arabiyat: ["arabiat", "arabyat"],
  rasasi: ["rasasiperfumes"],
};

export const getBrandLogo = (brand) => {
  const key = norm(brand);
  for (const k of [key, ...(aliases[key] || [])]) {
    const hit = logos.find((l) => l.name === k);
    if (hit) return hit.url;
  }
  return logos.find((l) => l.name.includes(key))?.url || null;
};