import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "../data/products";

interface WishlistContextType {
  items: Product[];
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>(() => {
    const saved = localStorage.getItem("maison_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("maison_wishlist", JSON.stringify(items));
  }, [items]);

  const toggleWishlist = (product: Product) => {
    setItems(current => {
      const exists = current.some(item => item.id === product.id);
      if (exists) {
        return current.filter(item => item.id !== product.id);
      }
      return [...current, product];
    });
  };

  const isWishlisted = (productId: string) => {
    return items.some(item => item.id === productId);
  };

  return (
    <WishlistContext.Provider value={{ items, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
