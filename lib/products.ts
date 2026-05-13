import type { CategorySlug, Product } from "./types";
import { BEADS_IMAGES, productImagePair } from "./site-images";

const { seedMix, assorted, wooden } = BEADS_IMAGES;

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  beads: "Beads",
  bags: "Bags",
  clothing: "Clothing",
  fascinators: "Fascinators",
};

export const products: Product[] = [
  {
    id: "p1",
    slug: "heritage-loose-glass-beads",
    name: "Lorem Glass Beads Strand",
    price: 48,
    category: "beads",
    colors: ["Ivory", "Gold", "Emerald"],
    description:
      "Lorem ipsum dolor beads sit shop buy adipiscing elit sed do eiusmod tempor incididunt ut labore.",
    images: [seedMix, assorted],
  },
  {
    id: "p2",
    slug: "midnight-seed-bead-mix",
    name: "Ipsum Seed Bead Mix",
    price: 36,
    category: "beads",
    colors: ["Charcoal", "Burgundy", "Gold"],
    description:
      "Dolor sit amet consectetur adipiscing elit bead mix cart order Excepteur sint occaecat dummy text.",
    images: [seedMix, wooden],
  },
  {
    id: "p3",
    slug: "emerald-sequin-bead-string",
    name: "Dolor Sequin Bead String",
    price: 52,
    category: "beads",
    colors: ["Emerald", "Ivory"],
    description:
      "Ut enim ad minim veniam beads quis nostrud exercitation fascinator ullamco laboris nisi dolore.",
    images: [assorted, wooden],
  },
  {
    id: "p4",
    slug: "safari-beaded-clutch",
    name: "Amet Beaded Clutch Bag",
    price: 198,
    category: "bags",
    colors: ["Burgundy", "Gold"],
    description:
      "Consectetur adipiscing elit bag lacinia—shop checkout lorem ipsum dolor tempor magna aliqua.",
    images: [...productImagePair(3)],
  },
  {
    id: "p5",
    slug: "ivory-lattice-bead-tote",
    name: "Elit Lattice Bead Tote",
    price: 265,
    category: "bags",
    colors: ["Ivory", "Charcoal"],
    description:
      "Sed ut perspiciatis unde bag omnis iste natus error sit beads voluptatem accusantium dummy.",
    images: [...productImagePair(4)],
  },
  {
    id: "p6",
    slug: "sunrise-crossbody",
    name: "Tempor Crossbody Bag",
    price: 178,
    category: "bags",
    colors: ["Gold", "Emerald"],
    description:
      "Nemo enim ipsam bag quia voluptas sit aspernatur aut odit aut fugit beads order cart lorem.",
    images: [...productImagePair(5)],
  },
  {
    id: "p7",
    slug: "burgundy-beaded-tunic",
    name: "Consectetur Beaded Tunic Dress",
    price: 340,
    category: "clothing",
    colors: ["Burgundy", "Ivory"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "At vero eos et accusamus dress clothing et iusto odio dignissimos ducimus beads shop lorem ipsum.",
    images: [...productImagePair(6)],
  },
  {
    id: "p8",
    slug: "gilded-capelet",
    name: "Ipsum Capelet Clothing",
    price: 420,
    category: "clothing",
    colors: ["Gold", "Charcoal"],
    sizes: ["One Size"],
    description:
      "Et harum quidem rerum facilis dress est et expedita distinctio nam libero tempore cum soluta.",
    images: [...productImagePair(7)],
  },
  {
    id: "p9",
    slug: "emerald-embroidered-wrap",
    name: "Dolor Embroidered Wrap Dress",
    price: 295,
    category: "clothing",
    colors: ["Emerald", "Ivory"],
    sizes: ["S", "M", "L"],
    description:
      "Neque porro quisquam est clothing adipisci velit beads sed quia non numquam eius modi tempora.",
    images: [...productImagePair(8)],
  },
  {
    id: "p10",
    slug: "crown-fascinator-volta",
    name: "Lorem Fascinator Crown",
    price: 185,
    category: "fascinators",
    colors: ["Gold", "Burgundy"],
    description:
      "Quis autem vel eum iure reprehenderit fascinator qui in ea voluptate velit esse quam nihil.",
    images: [...productImagePair(9)],
  },
  {
    id: "p11",
    slug: "ivory-feather-fascinator",
    name: "Ipsum Plume Fascinator",
    price: 148,
    category: "fascinators",
    colors: ["Ivory", "Emerald"],
    description:
      "Mollitia animi id est laborum fascinator et dolorum fuga beads buy order et harum quidem rerum.",
    images: [...productImagePair(10)],
  },
  {
    id: "p12",
    slug: "midnight-veil-fascinator",
    name: "Dolor Veil Fascinator",
    price: 168,
    category: "fascinators",
    colors: ["Charcoal", "Gold"],
    description:
      "Temporibus autem quibusdam fascinator et aut officiis debitis aut rerum necessitatibus saepe ut.",
    images: [...productImagePair(11)],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
