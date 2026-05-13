"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  startTransition,
  type ReactNode,
} from "react";
import type { CartLine } from "@/lib/types";
import { products } from "@/lib/products";

type CartContextValue = {
  lines: CartLine[];
  addLine: (
    line: Omit<CartLine, "id" | "quantity"> & { id?: string; quantity?: number }
  ) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "exclusive-beads-cart";

function lineKey(productId: string, color?: string, size?: string) {
  return [productId, color ?? "", size ?? ""].join("::");
}

function loadInitialLines(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed.map((row) => ({
      ...row,
      id: row.id ?? lineKey(row.productId, row.color, row.size),
    }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    startTransition(() => {
      setLines(loadInitialLines());
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const addLine = useCallback(
    (line: Omit<CartLine, "id" | "quantity"> & { id?: string; quantity?: number }) => {
      const id = line.id ?? lineKey(line.productId, line.color, line.size);
      const qty = line.quantity ?? 1;
      setLines((prev) => {
        const idx = prev.findIndex((l) => l.id === id);
        if (idx === -1) {
          return [
            ...prev,
            {
              id,
              productId: line.productId,
              color: line.color,
              size: line.size,
              quantity: qty,
            },
          ];
        }
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      });
    },
    []
  );

  const setQuantity = useCallback((lineId: string, quantity: number) => {
    setLines((prev) => {
      if (quantity <= 0) {
        return prev.filter((l) => l.id !== lineId);
      }
      return prev.map((l) =>
        l.id === lineId ? { ...l, quantity } : l
      );
    });
  }, []);

  const removeLine = useCallback((lineId: string) => {
    setLines((prev) => prev.filter((l) => l.id !== lineId));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const { cartCount, subtotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const line of lines) {
      const p = products.find((x) => x.id === line.productId);
      if (!p) continue;
      count += line.quantity;
      total += p.price * line.quantity;
    }
    return { cartCount: count, subtotal: total };
  }, [lines]);

  const value = useMemo(
    () => ({
      lines,
      addLine,
      setQuantity,
      removeLine,
      clearCart,
      cartCount,
      subtotal,
    }),
    [lines, addLine, setQuantity, removeLine, clearCart, cartCount, subtotal]
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function resolveCartLines(lines: CartLine[]) {
  return lines
    .map((line) => {
      const product = products.find((p) => p.id === line.productId);
      if (!product) return null;
      return {
        ...line,
        product,
        lineTotal: product.price * line.quantity,
      };
    })
    .filter(Boolean) as {
    id: string;
    productId: string;
    quantity: number;
    color?: string;
    size?: string;
    product: (typeof products)[number];
    lineTotal: number;
  }[];
}
