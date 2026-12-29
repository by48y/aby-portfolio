// Single source of truth for the locked 5-color "Warm Architectural Sand" palette
// Synchronized 1:1 with Figma Variable Collection: "Aby v5 — Warm Architectural Sand (5 Colors)"
export const PALETTE = {
  warmLinen: "#F6F3EC",
  sandStone: "#E8E2D5",
  espressoSlate: "#1E1C1A",
  deepTeal: "#0F6E7A",
  rustCoral: "#C74B32",
} as const;

export const PALETTE_HEX = {
  warmLinen: 0xf6f3ec,
  sandStone: 0xe8e2d5,
  espressoSlate: 0x1e1c1a,
  deepTeal: 0x0f6e7a,
  rustCoral: 0xc74b32,
} as const;

export interface SwatchMeta {
  name: string;
  hex: string;
  role: string;
  contrast: string;
}

export const PALETTE_SWATCHES: readonly SwatchMeta[] = [
  {
    name: "Warm Linen",
    hex: "#F6F3EC",
    role: "Kanvas terang utama & casing kaca keramik 3D",
    contrast: "Base Canvas",
  },
  {
    name: "Sand Stone",
    hex: "#E8E2D5",
    role: "Permukaan arsitektural sekunder & ring batu 3D",
    contrast: "13.0:1 vs Tinta",
  },
  {
    name: "Espresso Slate",
    hex: "#1E1C1A",
    role: "Tinta utama, panggung kontras 3D & inti ASCII",
    contrast: "15.4:1 AAA",
  },
  {
    name: "Deep Teal",
    hex: "#0F6E7A",
    role: "Rekayasa, rute aktif, kontur ASCII & inti kaca 3D",
    contrast: "5.37:1 AA",
  },
  {
    name: "Rust Coral",
    hex: "#C74B32",
    role: "Penanda grafis gerak, batas aktif & poros kalibrasi 3D",
    contrast: "4.23:1 UI/Grafis",
  },
] as const;
