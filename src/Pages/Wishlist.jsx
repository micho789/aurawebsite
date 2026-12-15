import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HiHeart } from "react-icons/hi";
import { useWishlist } from "../Context/WishlistContext";
import { getProduct } from "../data/products";
import { money } from "../Components/ProductItem";

export default function Wishlist() {
  const { ids, removeFromWishlist, moveToCart } = useWishlist();
  const items = ids.map(getProduct).filter(Boolean);

  return (
    <section className="container-x py-10 md:py-14">
      <Helmet><title>Your wishlist | Aura</title></Helmet>
      <h1 className="text-4xl text-gold-dark md:text-5xl">Your wishlist</h1>
      {items.length > 0 && <p className="mt-2 text-muted">{items.length} saved {items.length === 1 ? "perfume" : "perfumes"}</p>}

      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-gold p-10 text-center md:p-14">
          <h2 className="text-2xl">Nothing saved yet</h2>
          <p className="mt-2 text-muted">Tap the heart on any perfume to keep it here.</p>
          <Link to="/products" className="btn mt-6 bg-gold text-white hover:bg-gold-dark">Browse perfumes</Link>
        </div>
      ) : (
        // 2 columns on phones (1 on very small screens), 3 on tablets, 4 on desktops
        <div className="mt-8 grid grid-cols-2 gap-3 max-[359px]:grid-cols-1 sm:gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {items.map((p) => (
            <article
              key={p.id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-[0_15px_40px_-15px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_-15px_rgba(0,0,0,0.3)]"
            >
              <div className="relative">
                <Link to={`/products/${p.id}`} className="block overflow-hidden bg-mist">
                  <img src={p.image} alt={`${p.name} by ${p.brand}`} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
                </Link>
                <button
                  type="button"
                  onClick={() => { removeFromWishlist(p.id); toast.success("Removed from your wishlist"); }}
                  aria-label={`Remove ${p.name} from wishlist`}
                  title="Remove from wishlist"
                  className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-gold-dark shadow transition hover:scale-110 hover:bg-gold hover:text-white sm:h-9 sm:w-9"
                >
                  <HiHeart size={18} />
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
                <span className="text-xs text-muted">{p.brand}</span>
                <Link to={`/products/${p.id}`} className="break-words font-display text-lg leading-tight hover:text-gold-dark sm:text-xl">{p.name}</Link>
                <span className="font-medium text-gold-dark">{money(p.price)}</span>
                <div className="mt-auto flex flex-col gap-2 pt-3">
                  <button
                    onClick={() => { moveToCart(p); toast.success("Moved to your cart"); }}
                    className="btn w-full bg-gold !px-3 !py-2.5 text-xs text-white hover:bg-gold-dark sm:text-sm"
                  >
                    Move to cart
                  </button>
                  <button
                    onClick={() => { removeFromWishlist(p.id); toast.success("Removed from your wishlist"); }}
                    className="btn w-full border border-gold !px-3 !py-2.5 text-xs text-gold-dark hover:bg-gold hover:text-white sm:text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}