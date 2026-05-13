/** Product photography — loose beads */
export const BEADS_IMAGES = {
  seedMix:
    "/images/beads/preciosa-large-seed-beads-green-mix-20g-p21682-35691_zoom.jpg",
  assorted: "/images/beads/11842.jpg",
  wooden:
    "/images/beads/NaturalWoodenBeadsforCraftsLooseLargeHoleWoodBeadsforMacrameBeadsJewelryMakingBarrelWoodBeadsforHairBeadsBraidDreadlock_2.jpeg",
} as const;

/** Gallery assets in `public/images/hero/` */
export const HERO_GALLERY = {
  hero: "/images/hero/hero.png",
  bag: "/images/hero/bag.png",
  fascinator:
    "/images/hero/10022270230-02-mono-dipped-brim-disc-fascinator.jpeg",
} as const;

/** Legacy names for shop PLPs / homepage categories (same files as hero folder) */
export const SITE_IMAGES = {
  hero: HERO_GALLERY.hero,
  beadBag: HERO_GALLERY.bag,
  editorial: HERO_GALLERY.fascinator,
} as const;

/** Hero carousel — order and copy */
export const HERO_SLIDES = [
  {
    src: HERO_GALLERY.hero,
    alt: "Lorem ipsum dolor sit beads shop hero image",
  },
  {
    src: HERO_GALLERY.bag,
    alt: "Consectetur adipiscing beaded bag placeholder",
  },
  {
    src: HERO_GALLERY.fascinator,
    alt: "Dummy fascinator elit tempor image",
  },
] as const;

const { hero: H, beadBag: B, editorial: E } = SITE_IMAGES;

/** Two-image pairs for shop listings; cycles until you add per-product photos */
const PAIRS: [string, string][] = [
  [H, B],
  [B, E],
  [E, H],
];

export function productImagePair(index: number): [string, string] {
  return PAIRS[index % PAIRS.length]!;
}
