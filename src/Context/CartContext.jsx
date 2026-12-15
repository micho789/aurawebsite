import { createContext, useCallback, useContext, useMemo } from "react";
import { useToken, useUserList } from "./TokenContext";

const CartContext = createContext(null);

export const readOrders = (email) => {
  try {
    return JSON.parse(localStorage.getItem(`aura_orders_${email}`)) || [];
  } catch {
    return [];
  }
};
export const saveOrder = (email, order) =>
  localStorage.setItem(`aura_orders_${email}`, JSON.stringify([order, ...readOrders(email)]));

export function CartProvider({ children }) {
  const { isAuthenticated } = useToken();
  const [items, setItems] = useUserList("aura_cart");

  const addToCart = useCallback((product, quantity = 1, size) => {
    if (!isAuthenticated) return false;
    const chosen = size || product.sizes[0];
    setItems((prev) => {
      const key = `${product.id}-${chosen}`;
      const existing = prev.find((i) => i.key === key);
      if (existing) return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + quantity } : i));
      return [...prev, { key, id: product.id, name: product.name, brand: product.brand, image: product.image, price: product.price, size: chosen, quantity }];
    });
    return true;
  }, [isAuthenticated, setItems]);

  const removeFromCart = useCallback((key) => setItems((p) => p.filter((i) => i.key !== key)), [setItems]);
  const changeQuantity = useCallback(
    (key, delta) => setItems((p) => p.map((i) => (i.key === key ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i))),
    [setItems]
  );
  const clearCart = useCallback(() => setItems([]), [setItems]);

  const value = useMemo(() => {
    const count = items.reduce((n, i) => n + i.quantity, 0);
    const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= 200 ? 0 : 12;
    return { items, count, subtotal, shipping, total: subtotal + shipping, addToCart, removeFromCart, changeQuantity, clearCart };
  }, [items, addToCart, removeFromCart, changeQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
};
