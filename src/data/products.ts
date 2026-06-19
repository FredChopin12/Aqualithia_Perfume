export type Product = {
  id: string;
  slug: string;
  name: string;
  variantName: string;
  tagline: string;
  theme: string;
  scentFamily: string;
  shortDescription: string;
  longDescription: string;
  story: string;
  bottle: {
    color: string;
    material: string;
    cap: string;
    label: string;
    designMood: string;
  };
  packaging: {
    colorPalette: string[];
    illustration: string;
    boxText: string[];
    mood: string;
  };
  notes: {
    top: string[];
    middle: string[];
    base: string[];
  };
  occasion: string[];
  mood: string[];
  images: {
    bottle: string;
    box: string;
    hero: string;
    gallery: string[];
  };
  price?: number;
};

export const products: Product[] = [
  {
    id: "skyland",
    slug: "skyland",
    name: "AQUALITHIA Skyland",
    variantName: "Skyland",
    tagline: "Fresh air, silver skies, river mist, and forest breeze.",
    theme: "Fresh forest river island",
    scentFamily: "Fresh Aquatic Green",
    shortDescription:
      "A fresh and airy fragrance inspired by misty forests, flowing rivers, and birds flying through silver morning skies.",
    longDescription:
      "Skyland is designed for people who love clean, fresh, and natural scents. It captures the feeling of standing near a clear river surrounded by forest and morning mist. The opening is bright with bergamot and mint, the heart reveals soft white tea and lily of the valley, and the dry down settles into gentle musk and cedarwood.",
    story:
      "Skyland captures the feeling of walking through a misty forest island where silver rivers flow under a bright open sky. The scent opens fresh and clean, then settles into soft musk and gentle woods. It is the island of clarity, freedom, and open horizons.",
    bottle: {
      color: "Silver glass with cool blue and green reflections",
      material: "Clear glass with silver reflections",
      cap: "Sculptural bird-shaped cap in polished silver",
      label: "Clean premium silver label with frosted finish",
      designMood: "Fresh, natural, airy, elegant",
    },
    packaging: {
      colorPalette: ["Silver", "Soft Blue", "Fresh Green", "Mist White"],
      illustration: "Floating island with forest, river, sky, and birds",
      boxText: ["AQUALITHIA", "SKYLAND"],
      mood: "Fresh, cool, natural, peaceful",
    },
    notes: {
      top: ["Bergamot", "Fresh Mint", "Green Leaves", "Aquatic Breeze"],
      middle: ["White Tea", "Lily of the Valley", "Forest Herbs", "River Mist"],
      base: ["Soft Musk", "Cedarwood", "Clean Amber"],
    },
    occasion: ["Daily use", "Campus", "Office", "Casual hangout"],
    mood: ["Fresh", "Clean", "Natural", "Calm"],
    images: {
      bottle: "/images/products/skyland.png",
      box: "/images/products/skyland.png",
      hero: "/images/products/skyland.png",
      gallery: ["/images/products/skyland.png"],
    },
  },
  {
    id: "woodland",
    slug: "woodland",
    name: "AQUALITHIA Woodland",
    variantName: "Woodland",
    tagline: "Deep forests, polished wood, golden amber, and earthy elegance.",
    theme: "Warm woody amber island",
    scentFamily: "Woody Amber",
    shortDescription:
      "A warm woody amber fragrance inspired by deep forests, polished wood, golden resin, and earthy elegance.",
    longDescription:
      "Woodland is for those who appreciate warmth, depth, and sophistication. It opens with a spark of pink pepper and citrus peel, unfolds into a rich heart of amber, cedarwood, and sandalwood, and rests on a base of vanilla wood, musk, and smoky amber. Bold yet refined.",
    story:
      "Woodland is inspired by a warm forest island filled with polished wood, golden amber, and earthy calm. It is bold, mature, and elegant. This is the island of grounding, strength, and quiet confidence.",
    bottle: {
      color: "Brown amber glass with warm golden reflections",
      material: "Tinted glass with warm amber tone",
      cap: "Sculptural bird-shaped cap in antique bronze",
      label: "Premium label with wood-inspired embossed details",
      designMood: "Warm, bold, earthy, sophisticated",
    },
    packaging: {
      colorPalette: ["Dark Brown", "Amber", "Gold", "Wood Beige"],
      illustration: "Deep forest island, tree rings, wooden texture",
      boxText: ["AQUALITHIA", "WOODLAND"],
      mood: "Warm, bold, elegant, earthy",
    },
    notes: {
      top: ["Pink Pepper", "Citrus Peel", "Herbal Spice"],
      middle: ["Amber", "Cedarwood", "Sandalwood", "Dry Woods"],
      base: ["Vanilla Wood", "Musk", "Resin", "Smoky Amber"],
    },
    occasion: ["Evening events", "Date night", "Business meeting", "Special occasion"],
    mood: ["Warm", "Bold", "Elegant", "Earthy"],
    images: {
      bottle: "/images/products/woodland.png",
      box: "/images/products/woodland.png",
      hero: "/images/products/woodland.png",
      gallery: ["/images/products/woodland.png"],
    },
  },
  {
    id: "dreamland",
    slug: "dreamland",
    name: "AQUALITHIA Dreamland",
    variantName: "Dreamland",
    tagline: "Vanilla clouds, creamy white skies, and gentle dreamy warmth.",
    theme: "Soft sweet cloud island",
    scentFamily: "Sweet Vanilla Musk",
    shortDescription:
      "A soft sweet musky fragrance inspired by vanilla clouds, creamy white skies, and gentle dreamy warmth.",
    longDescription:
      "Dreamland is a soft escape into a floating island of clouds, vanilla warmth, and creamy musk. It opens with vanilla cream and pear blossom, blooms into white musk and jasmine petals, and settles into warm vanilla, cashmere musk, and creamy sandalwood. It feels gentle, sweet, and comforting.",
    story:
      "Dreamland is a soft escape into a floating island of clouds, vanilla warmth, and creamy musk. It feels gentle, sweet, and comforting. This is the island of dreams, softness, and serene beauty.",
    bottle: {
      color: "Pearl white glass with soft gold shimmer",
      material: "Pearl white translucent glass",
      cap: "Sculptural bird-shaped cap in pearl gold",
      label: "Elegant white and gold label with pearl finish",
      designMood: "Soft, sweet, feminine, premium",
    },
    packaging: {
      colorPalette: ["Pearl White", "Cream", "Soft Gold", "Pastel Sky"],
      illustration: "Cloud island, floating sky, soft mist, vanilla flowers",
      boxText: ["AQUALITHIA", "DREAMLAND"],
      mood: "Sweet, soft, feminine, premium",
    },
    notes: {
      top: ["Vanilla Cream", "Pear Blossom", "Soft Citrus"],
      middle: ["White Musk", "Jasmine Petals", "Powdery Floral"],
      base: ["Warm Vanilla", "Cashmere Musk", "Soft Amber", "Creamy Sandalwood"],
    },
    occasion: ["Daily use", "Romantic evening", "Gift", "Relaxation"],
    mood: ["Sweet", "Soft", "Dreamy", "Comforting"],
    images: {
      bottle: "/images/products/dreamland.png",
      box: "/images/products/dreamland.png",
      hero: "/images/products/dreamland.png",
      gallery: ["/images/products/dreamland.png"],
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getOtherProducts(currentSlug: string): Product[] {
  return products.filter((p) => p.slug !== currentSlug);
}
