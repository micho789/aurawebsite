import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { useToken } from "../Context/TokenContext";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";

export const money = (n) => `$${n.toFixed(2)}`;

/** Shared cart/wishlist actions. Guests are asked to sign in first. */
export function useProductActions() {
  const { isAuthenticated } = useToken();
  const { addToCart } = useCart();
  const { toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const requireLogin = () => {
    toast("Please sign in to continue", { icon: "🔒" });
    navigate("/login", { state: { from: location.pathname } });
  };

  return {
    add(product, quantity = 1, size) {
      if (!isAuthenticated) return requireLogin();
      addToCart(product, quantity, size);
      toast.success(`${product.name} added to your cart`);
    },
    wish(product) {
      if (!isAuthenticated) return requireLogin();
      const added = toggleWishlist(product.id);
      toast.success(added ? "Saved to your wishlist" : "Removed from your wishlist");
    },
  };
}

export default function ProductItem({ product }) {
  const { isWished } = useWishlist();
  const { isAuthenticated } = useToken();
  const { add, wish } = useProductActions();
  const wished = isAuthenticated && isWished(product.id);

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-[0_15px_40px_-15px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_-15px_rgba(0,0,0,0.3)]">
      <div className="relative overflow-hidden bg-mist">
        <Link to={`/products/${product.id}`} aria-label={`View ${product.name}`}>
          <img src={product.image} alt={`${product.name} by ${product.brand}`} className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        </Link>
        <button onClick={() => wish(product)} aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={wished} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-gold-dark shadow transition hover:bg-gold hover:text-white sm:h-10 sm:w-10">
          {wished ? <FaHeart /> : <FaRegHeart />}
        </button>
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1">
          {product.isNew && <span className="rounded-full bg-gold-dark px-2.5 py-1 text-[11px] text-white">New</span>}
          {product.isBestSeller && <span className="rounded-full bg-gold px-2.5 py-1 text-[11px] text-white">Best seller</span>}
          {product.discount && <span className="rounded-full bg-red-700 px-2.5 py-1 text-[11px] text-white">-{product.discount}%</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <span className="text-xs text-muted">{product.brand}</span>
        <Link to={`/products/${product.id}`} className="break-words font-display text-lg leading-tight text-ink hover:text-gold-dark sm:text-xl">{product.name}</Link>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2">
          {/* <span className="text-base text-ink">{money(product.price)}</span> */}
          <span className="text-base font-medium text-gold-dark">
            {product.oldPrice && <span className="mr-2 text-sm font-normal text-muted line-through">{money(product.oldPrice)}</span>}
            {money(product.price)}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted"><FaStar className="text-gold" />{product.rating}</span>
        </div>
        <div className="mt-auto pt-2">
          <button onClick={() => add(product)} className="btn w-full bg-gold !px-3 !py-2.5 text-xs text-white hover:bg-gold-dark sm:text-sm">Add to cart</button>
        </div>
      </div>
    </article>
  );
}