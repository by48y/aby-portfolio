// Single source of truth for v6 Botanical ASCII Studio palette
// Rooted in Ref 1 (Whitewash #EBE7E2, Olive Green #313607, Bougainvillea Pink #D9369C)
// extended with Alabaster Paper (#F7F4EF) and Deep Berry (#9E1D6E) for WCAG 2.1 AA compliance.
export const PALETTE = {
  whitewash: "#EBE7E2",
  paper: "#F7F4EF",
  olive: "#313607",
  oliveDeep: "#1E2204",
  pink: "#D9369C",
  berry: "#9E1D6E",
  blush: "#F5D9EA",
} as const;

export const PALETTE_HEX = {
  whitewash: 0xebe7e2,
  paper: 0xf7f4ef,
  olive: 0x313607,
  oliveDeep: 0x1e2204,
  pink: 0xd9369c,
  berry: 0x9e1d6e,
  blush: 0xf5d9ea,
} as const;
