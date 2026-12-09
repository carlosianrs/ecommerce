"use client"

import { createContext, ReactNode, useContext, useState } from "react";

export type CartProduct = {
  id_product: number;
  name: string;
  price: number;
  quantity: number;
}

type CartContextType = {
  products: CartProduct[];
  isOpenCart: boolean;
  total: number;
  totalItems: number;
  setIsOpenCart: (open: boolean) => void;
  addProduct: (product: CartProduct) => void;
  removeProduct: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<CartProduct[]>([]);
  const [isOpenCart, setIsOpenCart] = useState<boolean>(false);

  const total = products.reduce((sum, product) => sum + (product.price * product.quantity), 0)
  const totalItems = products.reduce((sum, product) => sum + product.quantity, 0)

  function addProduct(product: CartProduct) {
    if (!Number.isInteger(product.quantity) || product.quantity < 1) return;

    setProducts(current => {
      const exists = current.some(p => p.id_product === product.id_product);

      if (exists) {
        return current.map(p => p.id_product === product.id_product
          ? { ...p, quantity: p.quantity + product.quantity } : p
        )
      }

      return [...current, product];
    })

    setIsOpenCart(true)
  }

  function removeProduct(id: number) {
    setProducts(current =>
      current.filter(p => p.id_product !== id)
    )
  }

  function updateQuantity(id: number, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1) return;

    setProducts(current =>
      current.map(p => p.id_product === id ? { ...p, quantity } : p)
    )
  }

  function clearCart() {
    setProducts([]);
  }

  return (
    <CartContext.Provider
      value={{
        products,
        isOpenCart,
        total,
        totalItems,
        setIsOpenCart,
        addProduct,
        removeProduct,
        updateQuantity,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart deve estar dentro do CartProvider")
  }

  return context;
}