/* ============================================================
   Cap Market — products.js
   Product catalogue. Prices in Philippine pesos (₱).
   ============================================================ */

window.CAP_PRODUCTS = [
  {
    id: "midnight-classic-snapback",
    name: "Midnight Classic Snapback",
    category: "Snapback",
    price: 499,
    oldPrice: null,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 128,
    desc: "Your everyday go-to. A structured six-panel crown in deep black with a crisp flat brim and an adjustable snap closure.",
    details: ["Structured 6-panel crown", "Adjustable snapback closure", "100% cotton twill, flat brim"],
    bg: ["#ece7de", "#d7cfc2"],
    art: {
      crown: "#1d1d22", front: null, brim: "#1d1d22", texture: null,
      camo: null, rope: null, strip: null,
      strap: "#efe7d8", closure: "snap", brimShape: "flat",
      patchBg: "#f1e9da", patchFg: "#1d1d22"
    }
  },
  {
    id: "sunrise-trucker",
    name: "Sunrise Trucker",
    category: "Trucker",
    price: 549,
    oldPrice: null,
    badge: "New",
    rating: 4.8,
    reviews: 64,
    desc: "Breathable mesh back panels meet a bold burnt-orange front and flat brim. Built for long days and loud fits.",
    details: ["Breathable mesh back panels", "Foam-backed front panel", "Adjustable snap closure"],
    bg: ["#ffe9d8", "#ffd0b1"],
    art: {
      crown: "#f2ede4", front: "#d8542c", brim: "#d8542c", texture: "mesh",
      camo: null, rope: null, strip: null,
      strap: "#22252d", closure: "snap", brimShape: "flat",
      patchBg: "#1f2024", patchFg: "#ff9a5e"
    }
  },
  {
    id: "washed-sage-dad-hat",
    name: "Washed Sage Dad Hat",
    category: "Dad Hat",
    price: 449,
    oldPrice: null,
    badge: null,
    rating: 4.7,
    reviews: 93,
    desc: "Soft, garment-washed cotton in a laid-back sage tone. Curved brim, low profile, and an easy buckle strap.",
    details: ["Garment-washed cotton", "Curved brim, unstructured crown", "Metal buckle strap"],
    bg: ["#e9efe1", "#cfdcc0"],
    art: {
      crown: "#7f9272", front: null, brim: "#7a8d6d", texture: null,
      camo: null, rope: null, strip: null,
      strap: null, closure: "buckle", brimShape: "curved",
      patchBg: "#f4efdf", patchFg: "#4f6146"
    }
  },
  {
    id: "cherry-retro-snapback",
    name: "Cherry Retro Snapback",
    category: "Snapback",
    price: 519,
    oldPrice: null,
    badge: null,
    rating: 4.7,
    reviews: 72,
    desc: "A cherry-red crown with a contrast cream flat brim. Throwback energy with a modern flat-brim shape.",
    details: ["Two-tone crown and brim", "Structured flat brim", "Adjustable snap closure"],
    bg: ["#fbe3e1", "#f3c4c0"],
    art: {
      crown: "#b3242c", front: null, brim: "#efe6d6", texture: null,
      camo: null, rope: null, strip: null,
      strap: "#efe6d6", closure: "snap", brimShape: "flat",
      patchBg: "#efe6d6", patchFg: "#b3242c"
    }
  },
  {
    id: "terracotta-suede-5panel",
    name: "Terracotta Suede 5-Panel",
    category: "5-Panel",
    price: 599,
    oldPrice: null,
    badge: null,
    rating: 4.8,
    reviews: 57,
    desc: "Warm terracotta suede with a clean flat brim. A modern five-panel silhouette that pairs with everything.",
    details: ["Soft suede-look finish", "5-panel flat brim", "Adjustable snap strap"],
    bg: ["#fce6da", "#f4c9b4"],
    art: {
      crown: "#c25a3c", front: null, brim: "#b95336", texture: null,
      camo: null, rope: null, strip: null,
      strap: "#2a221d", closure: "snap", brimShape: "flat",
      patchBg: "#f6e8d8", patchFg: "#8f3a22"
    }
  },
  {
    id: "rope-detail-trucker",
    name: "Rope Detail Trucker",
    category: "Trucker",
    price: 629,
    oldPrice: null,
    badge: "New",
    rating: 4.9,
    reviews: 41,
    desc: "Our freshest drop. Crisp white mesh, a deep navy front, and a braided cream rope across the base for that vintage shop-cap feel.",
    details: ["Braided rope detail", "Structured foam front", "Adjustable snap closure"],
    bg: ["#e2ebf6", "#c4d4ea"],
    art: {
      crown: "#f2ede4", front: "#1f3350", brim: "#1f3350", texture: "mesh",
      camo: null, rope: "#efe2c8", strip: null,
      strap: "#1f3350", closure: "snap", brimShape: "flat",
      patchBg: "#efe2c8", patchFg: "#1f3350"
    }
  },
  {
    id: "jungle-camo-field-cap",
    name: "Jungle Camo Field Cap",
    category: "5-Panel",
    price: 529,
    oldPrice: 599,
    badge: "Sale",
    rating: 4.6,
    reviews: 38,
    desc: "All-over woodland camo on a lightweight five-panel with a curved brim. Ready for weekends out of town.",
    details: ["All-over camo print", "Lightweight cotton twill", "Metal buckle strap"],
    bg: ["#ecefdc", "#d4dab9"],
    art: {
      crown: "#66714a", front: null, brim: "#4b5538", texture: "camo",
      camo: ["#66714a", "#3d4830", "#a3946a", "#2c3224"], rope: null, strip: null,
      strap: null, closure: "buckle", brimShape: "curved",
      patchBg: "#1f2119", patchFg: "#e6d8b8"
    }
  },
  {
    id: "harbor-denim-dad-hat",
    name: "Harbor Denim Dad Hat",
    category: "Dad Hat",
    price: 559,
    oldPrice: null,
    badge: null,
    rating: 4.6,
    reviews: 47,
    desc: "Classic washed denim in a relaxed dad-hat shape. Broken-in comfort from day one, with a curved brim and buckle strap.",
    details: ["Washed cotton denim", "Curved brim, relaxed crown", "Antique buckle strap"],
    bg: ["#e4ecf6", "#c6d6e9"],
    art: {
      crown: "#43648e", front: null, brim: "#39567c", texture: "denim",
      camo: null, rope: null, strip: null,
      strap: null, closure: "buckle", brimShape: "curved",
      patchBg: "#c9a06c", patchFg: "#2c3e57"
    }
  },
  {
    id: "two-tone-court-snapback",
    name: "Two-Tone Court Snapback",
    category: "Snapback",
    price: 499,
    oldPrice: null,
    badge: null,
    rating: 4.8,
    reviews: 66,
    desc: "Royal blue back panels, a cream front and a matching blue flat brim. A clean two-tone look that stands out on court and off.",
    details: ["Two-tone colour-block panels", "Structured flat brim", "Adjustable snap closure"],
    bg: ["#e6ebfb", "#c9d4f3"],
    art: {
      crown: "#27448c", front: "#f1eadb", brim: "#27448c", texture: null,
      camo: null, rope: null, strip: null,
      strap: "#f1eadb", closure: "snap", brimShape: "flat",
      patchBg: "#27448c", patchFg: "#f4efe4"
    }
  },
  {
    id: "pine-performance-run-cap",
    name: "Pine Performance Run Cap",
    category: "Performance",
    price: 649,
    oldPrice: null,
    badge: "New",
    rating: 4.9,
    reviews: 35,
    desc: "Lightweight, quick-dry and made to move. Perforated panels and a reflective strip keep you cool from first kilometer to last.",
    details: ["Quick-dry performance fabric", "Perforated side panels", "Reflective strip detail"],
    bg: ["#e0f2ee", "#bfe2da"],
    art: {
      crown: "#1f5c54", front: null, brim: "#1b514a", texture: "perf",
      camo: null, rope: null, strip: "#9fe6d2",
      strap: null, closure: "none", brimShape: "curved",
      patchBg: "#143f3a", patchFg: "#9fe6d2"
    }
  },
  {
    id: "cloud-corduroy-5panel",
    name: "Cloud Corduroy 5-Panel",
    category: "5-Panel",
    price: 599,
    oldPrice: null,
    badge: null,
    rating: 4.8,
    reviews: 29,
    desc: "Cream corduroy with a rich brown brim and strap. Texture you can see and a fit that goes with everything.",
    details: ["Fine-wale corduroy crown", "Contrast brown brim", "Adjustable snap strap"],
    bg: ["#f7f1e4", "#eadcc3"],
    art: {
      crown: "#e6d8be", front: null, brim: "#7a5236", texture: "corduroy",
      camo: null, rope: null, strip: null,
      strap: "#7a5236", closure: "snap", brimShape: "flat",
      patchBg: "#7a5236", patchFg: "#f6ecdb"
    }
  },
  {
    id: "heavyweight-fitted-cap",
    name: "Heavyweight Fitted Cap",
    category: "Fitted",
    price: 579,
    oldPrice: 649,
    badge: "Sale",
    rating: 4.7,
    reviews: 51,
    desc: "Our olive heavyweight fitted — no strap, just a clean structured fit with a flat brim and tonal embroidery.",
    details: ["Heavyweight brushed cotton", "Structured fitted crown", "Flat brim, tonal stitch"],
    bg: ["#efeedb", "#d8d7b8"],
    art: {
      crown: "#5c6142", front: null, brim: "#4f5438", texture: null,
      camo: null, rope: null, strip: null,
      strap: null, closure: "none", brimShape: "flat",
      patchBg: "#1f2118", patchFg: "#d9d3a6"
    }
  }
];
