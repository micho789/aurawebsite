const enc = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export const bottle = (brand, tint, shape = 0, bg = "#F1EBE0") => {
  const bodies = [
    `<rect x="120" y="190" width="160" height="230" rx="10" fill="${tint}" fill-opacity=".85" stroke="#171717" stroke-opacity=".25"/>`,
    `<rect x="110" y="210" width="180" height="210" rx="70" fill="${tint}" fill-opacity=".85" stroke="#171717" stroke-opacity=".25"/>`,
    `<path d="M135 190h130l25 230H110z" fill="${tint}" fill-opacity=".85" stroke="#171717" stroke-opacity=".25"/>`,
  ];
  return enc(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="${bg}"/><ellipse cx="200" cy="440" rx="130" ry="14" fill="#171717" fill-opacity=".12"/>${bodies[shape % 3]}<rect x="165" y="130" width="70" height="62" fill="#171717"/><rect x="175" y="108" width="50" height="26" fill="#C5A46D"/><rect x="150" y="285" width="100" height="70" fill="#FAF8F5" fill-opacity=".92"/><text x="200" y="316" font-family="Georgia,serif" font-size="15" text-anchor="middle" fill="#171717">${brand.toUpperCase()}</text><text x="200" y="338" font-family="Georgia,serif" font-size="10" text-anchor="middle" fill="#858585" letter-spacing="3">PARFUM</text></svg>`);
};

const make = (id, name, brand, category, price, tint, shape, extra) => ({
  id, name, brand, category, price, tint,
  image: bottle(brand, tint, shape),
  gallery: [bottle(brand, tint, shape), bottle(brand, tint, shape, "#E7DFCF"), bottle(brand, tint, shape, "#D9CDB6")],
  sizes: ["50ml", "100ml", "200ml"],
  ...extra,
});


const catalog = [

  make(1, "9PM", "Afnan", "Men", 95, "#292D42", 0, {
    description: "A seductive fruity fragrance with warm vanilla, cinnamon and amber.",
    notes: { top: ["Apple", "Cinnamon"], middle: ["Lavender", "Orange Blossom"], base: ["Vanilla", "Amber"] },
    rating: 4.9, isBestSeller: true
  }),
  make(2, "Supremacy Not Only Intense", "Afnan", "Luxury", 145, "#A6A69B", 1, {
    description: "A powerful fruity woody fragrance with a smoky and sophisticated character.",
    notes: { top: ["Blackcurrant", "Bergamot"], middle: ["Oakmoss", "Patchouli"], base: ["Ambergris", "Musk"] },
    rating: 4.9, isBestSeller: true
  }),
  make(3, "Turathi Blue", "Afnan", "Fresh", 110, "#4385A3", 2, {
    description: "A refreshing citrus and woody fragrance with an elegant musky finish.",
    notes: { top: ["Citrus", "Mandarin"], middle: ["Amber", "Woody Notes"], base: ["Musk", "Spices"] },
    rating: 4.7
  }),
  make(4, "9AM Dive", "Afnan", "Fresh", 105, "#69A8B9", 0, {
    description: "An energetic aquatic fragrance with citrus freshness and aromatic woods.",
    notes: { top: ["Lemon", "Mint"], middle: ["Blackcurrant", "Apple"], base: ["Musk", "Cedar"] },
    rating: 4.6, isNew: true
  }),
  make(5, "Modest Une", "Afnan", "Men", 100, "#596B83", 1, {
    description: "A modern aromatic fragrance combining fresh citrus with warm woods.",
    notes: { top: ["Grapefruit", "Mint"], middle: ["Lavender", "Pink Pepper"], base: ["Cedar", "Amber"] },
    rating: 4.6
  }),

  // ==================== ARABIYAT ====================
  make(6, "Oud Al Layl", "Arabiyat", "Oriental", 125, "#59402F", 2, {
    description: "A rich Arabian fragrance featuring deep oud and warm oriental accords.",
    notes: { top: ["Saffron", "Spices"], middle: ["Oud", "Rose"], base: ["Amber", "Musk"] },
    rating: 4.7, isBestSeller: true
  }),
  make(7, "Arabiyat Floral Dreams", "Arabiyat", "Women", 105, "#E9B9C8", 0, {
    description: "A delicate floral fragrance with soft fruity sweetness and creamy musk.",
    notes: { top: ["Pear", "Peach"], middle: ["Rose", "Jasmine"], base: ["Vanilla", "Musk"] },
    rating: 4.5
  }),
  make(8, "Arabiyat Royal Oud", "Arabiyat", "Luxury", 145, "#8A6746", 1, {
    description: "An elegant oriental composition with luxurious woods and precious amber.",
    notes: { top: ["Cardamom", "Saffron"], middle: ["Oud", "Incense"], base: ["Amber", "Sandalwood"] },
    rating: 4.8
  }),
  make(9, "Arabiyat Rose Musk", "Arabiyat", "Women", 110, "#C77D91", 2, {
    description: "A romantic rose fragrance balanced with powdery florals and soft musk.",
    notes: { top: ["Red Berries", "Rose"], middle: ["Jasmine", "Peony"], base: ["White Musk", "Vanilla"] },
    rating: 4.6, isNew: true
  }),
  make(10, "Arabiyat Amber Touch", "Arabiyat", "Unisex", 120, "#B78348", 0, {
    description: "A warm amber fragrance with sweet spices and a smooth woody trail.",
    notes: { top: ["Bergamot", "Cinnamon"], middle: ["Amber", "Rose"], base: ["Vanilla", "Musk"] },
    rating: 4.6
  }),

  // ==================== ARMAF ====================
  make(11, "Club de Nuit Intense Man", "Armaf", "Men", 110, "#252B32", 1, {
    description: "A bold fruity smoky fragrance with a sophisticated woody finish.",
    notes: { top: ["Lemon", "Pineapple", "Blackcurrant"], middle: ["Birch", "Jasmine"], base: ["Musk", "Ambergris", "Vanilla"] },
    rating: 4.9, isBestSeller: true
  }),
  make(12, "Club de Nuit Woman", "Armaf", "Women", 105, "#D9A6B0", 2, {
    description: "A glamorous fruity floral fragrance with a warm and sensual finish.",
    notes: { top: ["Orange", "Grapefruit", "Peach"], middle: ["Rose", "Jasmine"], base: ["Patchouli", "Vanilla", "Musk"] },
    rating: 4.7
  }),
  make(13, "Tres Nuit", "Armaf", "Fresh", 95, "#78A6A0", 0, {
    description: "A fresh green aromatic fragrance with a clean and elegant character.",
    notes: { top: ["Lemon", "Verbena"], middle: ["Lavender", "Violet"], base: ["Ambergris", "Sandalwood"] },
    rating: 4.6
  }),
  make(14, "Odyssey Homme", "Armaf", "Men", 115, "#453A35", 1, {
    description: "A warm spicy fragrance with rich vanilla and an inviting oriental character.",
    notes: { top: ["Vanilla", "Amber"], middle: ["Spices", "Iris"], base: ["Woody Notes", "Musk"] },
    rating: 4.7, isNew: true
  }),
  make(15, "Club de Nuit Milestone", "Armaf", "Unisex", 120, "#A6B6B5", 2, {
    description: "A refreshing marine fragrance with fruity accords and a sophisticated mineral finish.",
    notes: { top: ["Sea Notes", "Red Fruits"], middle: ["Violet", "White Woods"], base: ["Musk", "Ambroxan"] },
    rating: 4.8
  }),

  // ==================== ASSAF ====================
  make(16, "Assaf Signature", "Assaf", "Luxury", 145, "#A9824B", 0, {
    description: "An elegant oriental-inspired composition with warm amber and rich woods.",
    notes: { top: ["Saffron", "Bergamot"], middle: ["Rose", "Amber"], base: ["Oud", "Musk"] },
    rating: 4.7
  }),
  make(17, "Assaf Royal Oud", "Assaf", "Oriental", 155, "#63422F", 1, {
    description: "A deep woody fragrance inspired by traditional Arabian perfumery.",
    notes: { top: ["Cardamom", "Spices"], middle: ["Oud", "Incense"], base: ["Sandalwood", "Amber"] },
    rating: 4.8, isBestSeller: true
  }),
  make(18, "Assaf Velvet Rose", "Assaf", "Women", 120, "#C9879A", 2, {
    description: "A sophisticated floral fragrance combining velvety rose with creamy musk.",
    notes: { top: ["Pear", "Bergamot"], middle: ["Rose", "Jasmine"], base: ["Vanilla", "White Musk"] },
    rating: 4.6
  }),
  make(19, "Assaf Amber Nights", "Assaf", "Unisex", 135, "#A66B39", 0, {
    description: "A warm evening fragrance featuring amber, spices and smoky woods.",
    notes: { top: ["Cinnamon", "Saffron"], middle: ["Amber", "Patchouli"], base: ["Vanilla", "Oud"] },
    rating: 4.7, isNew: true
  }),
  make(20, "Assaf Pure Musk", "Assaf", "Unisex", 110, "#D5CFC1", 1, {
    description: "A soft clean fragrance with delicate florals and a comforting musky base.",
    notes: { top: ["White Flowers", "Bergamot"], middle: ["Iris", "Jasmine"], base: ["White Musk", "Cedar"] },
    rating: 4.5
  }),

  // ==================== DKHOON ALEMIRATA ====================
  make(21, "Signature Gold", "Dkhoon Alemarita", "Luxury", 180, "#B58B43", 2, {
    description: "A luxurious signature fragrance with rich oriental accords and warm woods.",
    notes: { top: ["Saffron", "Spices"], middle: ["Amber", "Rose"], base: ["Oud", "Musk"] },
    rating: 4.8, isBestSeller: true
  }),
  make(22, "Vanilla Wood", "Dkhoon Alemarita", "Unisex", 165, "#B88A61", 0, {
    description: "A creamy woody fragrance blending sweet vanilla with warm sandalwood.",
    notes: { top: ["Bergamot", "Vanilla"], middle: ["Cedar", "Tonka Bean"], base: ["Sandalwood", "Musk"] },
    rating: 4.7
  }),
  make(23, "Jota Collection", "Dkhoon Alemarita", "Luxury", 210, "#55453C", 1, {
    description: "A sophisticated collection-inspired woody fragrance with an elegant oriental trail.",
    notes: { top: ["Spices", "Bergamot"], middle: ["Amber", "Woody Notes"], base: ["Oud", "Musk"] },
    rating: 4.8, isNew: true
  }),
  make(24, "Force Collection", "Dkhoon Alemarita", "Men", 195, "#34465B", 2, {
    description: "A confident masculine-inspired fragrance with fresh spices and powerful woods.",
    notes: { top: ["Grapefruit", "Pepper"], middle: ["Lavender", "Geranium"], base: ["Cedar", "Amber"] },
    rating: 4.6
  }),
  make(25, "Diva Set", "Dkhoon Alemarita", "Gift Sets", 230, "#D3A0A9", 0, {
    description: "An elegant feminine fragrance gift set with soft florals and warm sweet accords.",
    notes: { top: ["Pear", "Peach"], middle: ["Rose", "Jasmine"], base: ["Vanilla", "Musk"] },
    rating: 4.8, isGiftSet: true, sizes: ["Set"]
  }),

  // ==================== LATTAFA ====================
  make(26, "Asad", "Lattafa", "Men", 90, "#292B30", 1, {
    description: "A bold spicy oriental fragrance with rich vanilla, tobacco and warm amber.",
    notes: { top: ["Black Pepper", "Pineapple", "Tobacco"], middle: ["Coffee", "Patchouli", "Iris"], base: ["Vanilla", "Amber", "Dry Woods"] },
    rating: 4.9, isBestSeller: true
  }),
  make(27, "Yara", "Lattafa", "Women", 85, "#E8A6C0", 2, {
    description: "A sweet and creamy gourmand fragrance with tropical fruits and soft vanilla.",
    notes: { top: ["Orchid", "Heliotrope", "Tangerine"], middle: ["Gourmand Accord", "Tropical Fruits"], base: ["Vanilla", "Musk", "Sandalwood"] },
    rating: 4.8, isNew: true
  }),
  make(28, "Khamrah", "Lattafa", "Oriental", 105, "#B77B45", 0, {
    description: "A rich gourmand fragrance with cinnamon, dates and sweet vanilla.",
    notes: { top: ["Cinnamon", "Nutmeg", "Bergamot"], middle: ["Dates", "Praline", "Tuberose"], base: ["Vanilla", "Tonka Bean", "Amber"] },
    rating: 4.9, isBestSeller: true
  }),
  make(29, "Fakhar Black", "Lattafa", "Men", 95, "#30343D", 1, {
    description: "A fresh aromatic fragrance with elegant florals and a warm woody base.",
    notes: { top: ["Apple", "Bergamot", "Ginger"], middle: ["Lavender", "Sage", "Juniper"], base: ["Tonka Bean", "Amberwood", "Cedar"] },
    rating: 4.7
  }),
  make(30, "Bade'e Al Oud Honor & Glory", "Lattafa", "Unisex", 110, "#D3A45D", 2, {
    description: "A distinctive sweet and spicy fragrance with pineapple, creamy vanilla and warm woods.",
    notes: { top: ["Pineapple", "Creme Brulee"], middle: ["Cinnamon", "Turmeric"], base: ["Vanilla", "Sandalwood", "Cashmeran"] },
    rating: 4.8
  }),

  // ==================== LAVERNE ====================
  make(31, "Laverne Red", "Laverne", "Women", 120, "#B94D59", 0, {
    description: "A vibrant feminine-inspired fragrance with fruity sweetness and warm florals.",
    notes: { top: ["Red Berries", "Bergamot"], middle: ["Rose", "Jasmine"], base: ["Vanilla", "Musk"] },
    rating: 4.6
  }),
  make(32, "Laverne Blue", "Laverne", "Fresh", 110, "#5593B5", 1, {
    description: "A refreshing aromatic fragrance with bright citrus and clean woody accords.",
    notes: { top: ["Bergamot", "Lemon"], middle: ["Lavender", "Geranium"], base: ["Cedar", "Musk"] },
    rating: 4.7, isBestSeller: true
  }),
  make(33, "Laverne Oud", "Laverne", "Oriental", 145, "#70503A", 2, {
    description: "A rich oriental-inspired fragrance with deep oud and smooth amber.",
    notes: { top: ["Saffron", "Cardamom"], middle: ["Oud", "Rose"], base: ["Amber", "Sandalwood"] },
    rating: 4.8
  }),
  make(34, "Laverne Musk", "Laverne", "Unisex", 105, "#D8D1C5", 0, {
    description: "A clean and soft musk fragrance with subtle florals and creamy woods.",
    notes: { top: ["White Pear", "Bergamot"], middle: ["Iris", "Jasmine"], base: ["White Musk", "Cedar"] },
    rating: 4.5
  }),
  make(35, "Laverne Gold", "Laverne", "Luxury", 155, "#C39A52", 1, {
    description: "A warm luxurious fragrance combining sweet amber with elegant spices.",
    notes: { top: ["Mandarin", "Saffron"], middle: ["Amber", "Rose"], base: ["Vanilla", "Musk"] },
    rating: 4.7, isNew: true
  }),

  // ==================== MATCH HOMIE ====================
  make(36, "Match Homie Oud", "Match Homie", "Luxury", 145, "#72503A", 2, {
    description: "An oriental-inspired fragrance with rich oud, spices and warm woody accords.",
    notes: { top: ["Cardamom", "Saffron"], middle: ["Oud", "Rose"], base: ["Amber", "Leather", "Musk"] },
    rating: 4.7
  }),
  make(37, "Match Homie Sweet Bloom", "Match Homie", "Women", 95, "#E6B5C5", 0, {
    description: "A cheerful floral gourmand fragrance with fruity notes and creamy vanilla.",
    notes: { top: ["Peach", "Red Berries"], middle: ["Jasmine", "Peony"], base: ["Vanilla", "Musk"] },
    rating: 4.5, isNew: true
  }),
  make(38, "Match Homie Amber", "Match Homie", "Oriental", 120, "#B87842", 1, {
    description: "A warm amber fragrance with sweet spices and a smooth sensual finish.",
    notes: { top: ["Cinnamon", "Bergamot"], middle: ["Amber", "Jasmine"], base: ["Vanilla", "Tonka Bean"] },
    rating: 4.6
  }),
  make(39, "Match Homie Fresh", "Match Homie", "Fresh", 100, "#75A9B7", 2, {
    description: "A bright fresh fragrance with citrus, aromatic herbs and clean woods.",
    notes: { top: ["Lemon", "Grapefruit"], middle: ["Mint", "Lavender"], base: ["Cedar", "Musk"] },
    rating: 4.5
  }),
  make(40, "Match Homie Musk", "Match Homie", "Unisex", 110, "#D1C8BB", 0, {
    description: "A soft everyday fragrance with powdery musk and delicate floral notes.",
    notes: { top: ["Pear", "Bergamot"], middle: ["Iris", "Violet"], base: ["White Musk", "Vanilla"] },
    rating: 4.6
  }),

  // ==================== RASASI ====================
  make(41, "Hawas For Him", "Rasasi", "Men", 105, "#4B8294", 1, {
    description: "A vibrant aquatic fragrance blending fresh fruits with ambergris and woody accords.",
    notes: { top: ["Apple", "Lemon", "Cinnamon"], middle: ["Watery Notes", "Plum", "Cardamom"], base: ["Ambergris", "Musk", "Driftwood"] },
    rating: 4.9, isBestSeller: true
  }),
  make(42, "La Yuqawam Pour Homme", "Rasasi", "Luxury", 175, "#4A3029", 2, {
    description: "A sophisticated leather fragrance with fruity freshness and a rich smoky character.",
    notes: { top: ["Raspberry", "Saffron", "Thyme"], middle: ["Olibanum", "Jasmine"], base: ["Leather", "Suede", "Amber"] },
    rating: 4.8
  }),
  make(43, "Daarej Pour Homme", "Rasasi", "Men", 95, "#725044", 0, {
    description: "A warm spicy oriental fragrance with creamy vanilla and smooth woods.",
    notes: { top: ["Cardamom", "Artemisia"], middle: ["Rose", "Orris"], base: ["Vanilla", "Amber", "Patchouli"] },
    rating: 4.7
  }),
  make(44, "Shuhrah Pour Homme", "Rasasi", "Men", 115, "#454B42", 1, {
    description: "A distinctive woody smoky fragrance with aromatic freshness and earthy depth.",
    notes: { top: ["Lemon", "Sage"], middle: ["Rose", "Jasmine"], base: ["Leather", "Oakmoss", "Musk"] },
    rating: 4.7, isNew: true
  }),

];

// Sale discounts (percent) by product id
const discounts = { 2: 20, 4: 15, 6: 25, 8: 10, 11: 30, 13: 20, 14: 25, 18: 15 };

export const products = catalog.map((p) => {
  const discount = discounts[p.id];
  if (!discount) return p;
  return { ...p, discount, oldPrice: p.price, price: Math.round(p.price * (100 - discount)) / 100 };
});

export const categories = [
  { name: "Men", label: "Men's Perfumes", blurb: "Woody, aromatic and confident." },
  { name: "Women", label: "Women's Perfumes", blurb: "Floral, fruity and radiant." },
  { name: "Unisex", label: "Unisex Perfumes", blurb: "Made to be shared." },
  { name: "Luxury", label: "Luxury Perfumes", blurb: "Rare materials, small batches." },
  { name: "Fresh", label: "Fresh Fragrances", blurb: "Citrus, marine and green." },
  { name: "Oriental", label: "Oriental Fragrances", blurb: "Amber, spice and oud." },
];

export const brands = ["Afnan" , "Arabiyat" , "Armaf" , "Assaf" , "Dkhoon Alemarita" , "Lattafa" , "Laverne" , "Match Homie" , "Rasasi"];

// export const brands = ["Dior", "Chanel", "Tom Ford", "Yves Saint Laurent", "Gucci", "Versace", "Burberry", "Prada"];

export const getProduct = (id) => products.find((p) => p.id === Number(id));




//const catalog = [
  // make(1, "Sauvage Eau de Parfum", "Dior", "Men", 120, "#5B7FA6", 0, { description: "A radiant, raw composition built around a bright citrus opening and a warm, ambery trail.", notes: { top: ["Bergamot", "Pepper"], middle: ["Lavender", "Geranium"], base: ["Vanilla", "Amber"] }, rating: 4.8, isNew: true, isBestSeller: true }),
  // make(2, "J'adore", "Dior", "Women", 135, "#E2C27D", 1, { description: "A luminous floral bouquet of ylang-ylang and rose, polished and unmistakably feminine.", notes: { top: ["Pear", "Melon"], middle: ["Jasmine", "Rose"], base: ["Musk", "Cedar"] }, rating: 4.7, isBestSeller: true }),
  // make(3, "Bleu de Chanel", "Chanel", "Men", 142, "#2F4A7A", 0, { description: "An aromatic-woody fragrance with a clean, free-spirited character and quiet confidence.", notes: { top: ["Grapefruit", "Mint"], middle: ["Ginger", "Nutmeg"], base: ["Sandalwood", "Cedar"] }, rating: 4.9, isBestSeller: true }),
  // make(4, "Coco Mademoiselle", "Chanel", "Women", 150, "#E8B4A0", 2, { description: "A sparkling oriental with orange, rose and a sensual patchouli base.", notes: { top: ["Orange", "Bergamot"], middle: ["Rose", "Jasmine"], base: ["Patchouli", "Vanilla"] }, rating: 4.8, isNew: true }),
  // make(5, "Oud Wood", "Tom Ford", "Oriental", 285, "#6B4A32", 0, { description: "Rare oud, sandalwood and cardamom blend into a smoky, exotic signature.", notes: { top: ["Cardamom", "Pink Pepper"], middle: ["Oud", "Rosewood"], base: ["Sandalwood", "Amber"] }, rating: 4.9, isBestSeller: true }),
  // make(6, "Black Orchid", "Tom Ford", "Luxury", 195, "#2A1F33", 1, { description: "A dark, opulent floral of black truffle and orchid with a velvety base.", notes: { top: ["Truffle", "Bergamot"], middle: ["Orchid", "Spice"], base: ["Patchouli", "Vanilla"] }, rating: 4.6, isNew: true }),
  // make(7, "Libre", "Yves Saint Laurent", "Women", 130, "#D9A441", 2, { description: "A bold lavender and orange blossom pairing that celebrates freedom.", notes: { top: ["Lavender", "Mandarin"], middle: ["Orange Blossom", "Jasmine"], base: ["Vanilla", "Musk"] }, rating: 4.7, isBestSeller: true }),
  // make(8, "Y Eau de Parfum", "Yves Saint Laurent", "Fresh", 118, "#4C8FA3", 0, { description: "A crisp, aquatic-woody scent with apple and sage for everyday freshness.", notes: { top: ["Apple", "Ginger"], middle: ["Sage", "Geranium"], base: ["Cedar", "Tonka Bean"] }, rating: 4.5 }),
  // make(9, "Guilty Pour Homme", "Gucci", "Men", 105, "#8A5A44", 2, { description: "A magnetic mix of citrus and lavender over a soft woody base.", notes: { top: ["Lemon", "Lavender"], middle: ["Orange Blossom"], base: ["Cedar", "Patchouli"] }, rating: 4.4 }),
  // make(10, "Bloom", "Gucci", "Women", 112, "#C9D6A8", 1, { description: "A rich white-floral garden of jasmine and tuberose, lush and natural.", notes: { top: ["Natural Jasmine"], middle: ["Tuberose", "Rangoon Creeper"], base: ["Orris Root"] }, rating: 4.6, isNew: true }),
  // make(11, "Acqua di Giò", "Armani", "Fresh", 98, "#7FB3C8", 0, { description: "A marine, sun-washed classic that captures the freshness of the Mediterranean.", notes: { top: ["Marine Notes", "Lime"], middle: ["Jasmine", "Rosemary"], base: ["White Musk", "Cedar"] }, rating: 4.7, isBestSeller: true }),
  // make(12, "Armani Code", "Armani", "Men", 110, "#3B3B3F", 2, { description: "A seductive blend of bergamot, olive blossom and tonka bean.", notes: { top: ["Bergamot", "Lemon"], middle: ["Olive Blossom", "Star Anise"], base: ["Tonka Bean", "Leather"] }, rating: 4.5 }),
  // make(13, "Eros", "Versace", "Fresh", 92, "#38B2AC", 0, { description: "A fresh, charged scent of mint, green apple and lemon with a vanilla base.", notes: { top: ["Mint", "Green Apple"], middle: ["Tonka Bean", "Geranium"], base: ["Vanilla", "Oakmoss"] }, rating: 4.4, isNew: true }),
  // make(14, "Bright Crystal", "Versace", "Women", 88, "#F2B5C4", 1, { description: "A sparkling floral with pomegranate, peony and a transparent musk.", notes: { top: ["Pomegranate", "Yuzu"], middle: ["Peony", "Magnolia"], base: ["Musk", "Amber"] }, rating: 4.3 }),
  // make(15, "Aventus", "Creed", "Luxury", 365, "#9AA3A8", 0, { description: "A celebrated chypre-fruity fragrance of pineapple, birch and smoky musk.", notes: { top: ["Pineapple", "Bergamot"], middle: ["Birch", "Jasmine"], base: ["Musk", "Oakmoss"] }, rating: 4.9, isBestSeller: true }),
  // make(16, "Silver Mountain Water", "Creed", "Unisex", 330, "#B9CDD6", 2, { description: "An icy, green-tea freshness inspired by snow-capped alpine streams.", notes: { top: ["Bergamot", "Mandarin"], middle: ["Green Tea", "Blackcurrant"], base: ["Musk", "Sandalwood"] }, rating: 4.7, isNew: true }),
  // make(17, "Good Girl", "Carolina Herrera", "Oriental", 128, "#2D2A4A", 1, { description: "A duality of jasmine and cocoa in an iconic stiletto-shaped bottle.", notes: { top: ["Almond", "Coffee"], middle: ["Jasmine Sambac", "Tuberose"], base: ["Tonka Bean", "Cacao"] }, rating: 4.7, isBestSeller: true }),
  // make(18, "212 VIP Men", "Carolina Herrera", "Unisex", 102, "#C0392B", 0, { description: "A party-ready fragrance of vodka accord, passionfruit and woods.", notes: { top: ["Passionfruit", "Lime"], middle: ["Ginger", "Mint"], base: ["Musk", "Woods"] }, rating: 4.3 }),
  // make(19, "Amber Nuit", "Aura Maison", "Oriental", 210, "#B5733A", 1, { description: "Our house signature: resinous amber, saffron and smoked vanilla for long evenings.", notes: { top: ["Saffron", "Cinnamon"], middle: ["Amber", "Rose"], base: ["Vanilla", "Incense"] }, rating: 4.8, isNew: true }),
  // make(20, "Lune Blanche", "Aura Maison", "Unisex", 175, "#E9E4D6", 2, { description: "A soft, skin-close iris and white musk composition made to be shared.", notes: { top: ["Pear", "Aldehydes"], middle: ["Iris", "Violet"], base: ["White Musk", "Cashmeran"] }, rating: 4.6 }),
  // make(21, "Dior Icons Gift Set", "Dior", "Gift Sets", 210, "#E2C27D", 1, { description: "Sauvage and J'adore travel minis in one keepsake box.", notes: { top: ["Bergamot", "Pear"], middle: ["Jasmine", "Lavender"], base: ["Vanilla", "Amber"] }, rating: 4.8, isGiftSet: true, sizes: ["Set"] }),
  // make(22, "Chanel Signature Duo", "Chanel", "Gift Sets", 245, "#2F4A7A", 0, { description: "Bleu de Chanel and Coco Mademoiselle, a matched pair.", notes: { top: ["Grapefruit", "Orange"], middle: ["Rose", "Jasmine"], base: ["Sandalwood", "Patchouli"] }, rating: 4.9, isGiftSet: true, sizes: ["Set"] }),
  // make(23, "Tom Ford Private Set", "Tom Ford", "Gift Sets", 320, "#6B4A32", 2, { description: "Oud Wood and Black Orchid discovery set for the collector.", notes: { top: ["Cardamom", "Truffle"], middle: ["Oud", "Orchid"], base: ["Sandalwood", "Vanilla"] }, rating: 4.8, isGiftSet: true, sizes: ["Set"] }),
  // make(24, "YSL Libre Gift Box", "Yves Saint Laurent", "Gift Sets", 165, "#D9A441", 2, { description: "Libre eau de parfum with a body lotion, gift wrapped.", notes: { top: ["Lavender", "Mandarin"], middle: ["Orange Blossom"], base: ["Vanilla", "Musk"] }, rating: 4.7, isGiftSet: true, sizes: ["Set"] }),
  // make(25, "Gucci Bloom Set", "Gucci", "Gift Sets", 140, "#C9D6A8", 1, { description: "Bloom eau de parfum with a travel spray and satin pouch.", notes: { top: ["Natural Jasmine"], middle: ["Tuberose"], base: ["Orris Root"] }, rating: 4.6, isGiftSet: true, sizes: ["Set"] }),
  // make(26, "Armani Fresh Pair", "Armani", "Gift Sets", 150, "#7FB3C8", 0, { description: "Acqua di Giò and Armani Code, one fresh and one evening scent.", notes: { top: ["Lime", "Bergamot"], middle: ["Jasmine", "Olive Blossom"], base: ["Cedar", "Tonka Bean"] }, rating: 4.6, isGiftSet: true, sizes: ["Set"] }),

 // { name: "Gift Sets", label: "Gift Sets", blurb: "Ready to wrap, ready to give." },

//];