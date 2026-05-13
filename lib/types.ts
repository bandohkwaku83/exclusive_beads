export type CategorySlug = "beads" | "bags" | "clothing" | "fascinators";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: CategorySlug;
  colors: string[];
  sizes?: string[];
  description: string;
  images: string[];
};

export type CartLine = {
  /** Stable key for this variant row */
  id: string;
  productId: string;
  quantity: number;
  color?: string;
  size?: string;
};

export type OrderPayload = {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  notes: string;
  paymentMethod: string;
  lines: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
    color?: string;
    size?: string;
    image: string;
  }[];
  subtotal: number;
};
