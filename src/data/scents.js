export const scents = ["Floral", "Sweet", "Citrus", "Woody", "Fruity"];

const notesByScent = {
  Floral: ["lavender", "geranium", "jasmine", "rose", "orchid", "orange blossom", "olive blossom", "natural jasmine", "tuberose", "rangoon creeper", "orris root", "jasmine sambac", "peony", "magnolia", "iris", "violet"],
  Sweet: ["vanilla", "tonka bean", "cacao", "almond", "coffee", "cinnamon", "amber"],
  Citrus: ["bergamot", "grapefruit", "orange", "mandarin", "lemon", "lime", "yuzu"],
  Woody: ["cedar", "sandalwood", "oud", "rosewood", "patchouli", "oakmoss", "birch", "woods", "leather", "incense", "cashmeran"],
  Fruity: ["pear", "melon", "apple", "green apple", "pineapple", "pomegranate", "passionfruit", "blackcurrant"],
};

export const hasScent = (product, scent) => {
  const key = Object.keys(notesByScent).find((k) => k.toLowerCase() === String(scent).toLowerCase());
  if (!key) return false;
  const n = product.notes || {};
  const notes = [...(n.top || []), ...(n.middle || []), ...(n.base || [])].map((x) => x.toLowerCase());
  return notesByScent[key].some((x) => notes.includes(x));
};