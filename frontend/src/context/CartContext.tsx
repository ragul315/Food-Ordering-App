import { createContext, useContext, useState, type ReactNode } from "react";

interface FoodItem {
  id: number;
  name: string;
  price: number;
  qty: number;
  category: string;
  is_available: string;
  description?: string;
}
interface CartContextType {
  cart: FoodItem[];
  setCart: (newCart: FoodItem[]) => void;
  addToCart: (item: FoodItem) => void;
  increaseQty: (id: number) => void;
  decreaseQty: (id: number) => void;
  removeItem: (id: number) => void;
}
const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartState, _setCartState] = useState<FoodItem[]>(() =>
    JSON.parse(localStorage.getItem("cart") || "[]"),
  );
  function setCart(newCart: FoodItem[]) {
    _setCartState(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  }
  function addToCart(item: FoodItem) {
    const curIndex = cartState.findIndex((c) => c.id === item.id);
    let newCart = [...cartState];
    if (curIndex !== -1) {
      newCart[curIndex].qty += 1;
    } else {
      newCart.push({ ...item, qty: 1 });
    }
    setCart(newCart);
  }
  function increaseQty(id: number) {
    const newCart = cartState.map((c) =>
      c.id === id ? { ...c, qty: c.qty + 1 } : c,
    );
    setCart(newCart);
  }
  function decreaseQty(id: number) {
    let newCart = cartState.map((c) =>
      c.id === id ? { ...c, qty: c.qty - 1 } : c,
    );
    newCart = newCart.filter((c) => c.qty > 0);
    setCart(newCart);
  }
  function removeItem(id: number) {
    const newCart = cartState.filter((c) => c.id !== id);
    setCart(newCart);
  }

  return (
    <CartContext.Provider value={{ cart: cartState, setCart,addToCart,increaseQty,decreaseQty,removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
