import { createContext, useCallback, useContext, useMemo } from "react";
import { useToken, useUserList } from "./TokenContext";
import { useCart } from "./CartContext";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { isAuthenticated } = useToken();
  const { addToCart } = useCart();
  const [ids, setIds] = useUserList("aura_wishlist");

  const toggleWishlist = useCallback((productId) => {
    if (!isAuthenticated) return null;
    const has = ids.includes(productId);
    setIds((prev) => (has ? prev.filter((i) => i !== productId) : [...prev, productId]));
    return !has;
  }, [ids, isAuthenticated, setIds]);

  const removeFromWishlist = useCallback((productId) => setIds((p) => p.filter((i) => i !== productId)), [setIds]);

  const moveToCart = useCallback((product) => {
    addToCart(product, 1);
    setIds((p) => p.filter((i) => i !== product.id));
  }, [addToCart, setIds]);

  const value = useMemo(
    () => ({ ids, count: ids.length, isWished: (id) => ids.includes(id), toggleWishlist, removeFromWishlist, moveToCart }),
    [ids, toggleWishlist, removeFromWishlist, moveToCart]
  );
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
};
