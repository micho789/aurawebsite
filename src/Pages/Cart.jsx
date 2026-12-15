import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineTrash } from "react-icons/hi";
import { useCart } from "../Context/CartContext";
import { money } from "../Components/ProductItem";

const card = "rounded-3xl border border-gold/30 bg-white shadow-[0_25px_70px_-20px_rgba(0,0,0,0.25)]";

export default function Cart() {
  const { items, count, subtotal, shipping, total, changeQuantity, removeFromCart, clearCart } = useCart();

  return (
    <section className="container-x py-10 md:py-14">
      <Helmet><title>Your cart | Aura</title></Helmet>
      <h1 className="text-4xl text-gold-dark md:text-5xl">Your cart</h1>
      {items.length > 0 && <p className="mt-2 text-muted">{count} {count === 1 ? "item" : "items"}</p>}

      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-gold p-10 text-center md:p-14">
          <h2 className="text-2xl">Your cart is empty</h2>
          <p className="mt-2 text-muted">Add a fragrance to get started.</p>
          <Link to="/products" className="btn mt-6 bg-gold text-white hover:bg-gold-dark">Browse perfumes</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
          <ul className={`divide-y divide-gold/20 overflow-hidden ${card}`}>
            {items.map((i) => (
              <li key={i.key} className="flex gap-3 p-4 sm:gap-4 sm:p-5">
                <Link to={`/products/${i.id}`} className="shrink-0">
                  <img src={i.image} alt={`${i.name} by ${i.brand}`} className="h-28 w-24 rounded-2xl bg-mist object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                  <div className="flex justify-between gap-3">
                    <div className="min-w-0">
                      <Link to={`/products/${i.id}`} className="break-words font-display text-lg leading-tight hover:text-gold-dark sm:text-xl">{i.name}</Link>
                      <p className="text-sm text-muted">{i.brand} · {i.size}</p>
                    </div>
                    <span className="shrink-0 font-medium text-gold-dark">{money(i.price * i.quantity)}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center rounded-full border border-gold">
                      <button onClick={() => changeQuantity(i.key, -1)} aria-label={`Decrease ${i.name}`} className="h-9 w-9 rounded-full text-gold-dark transition hover:bg-gold hover:text-white">−</button>
                      <span className="w-8 text-center" aria-live="polite">{i.quantity}</span>
                      <button onClick={() => changeQuantity(i.key, 1)} aria-label={`Increase ${i.name}`} className="h-9 w-9 rounded-full text-gold-dark transition hover:bg-gold hover:text-white">+</button>
                    </div>
                    <button onClick={() => { removeFromCart(i.key); toast.success("Removed from your cart"); }} className="flex items-center gap-1 text-sm text-muted transition hover:text-red-700"><HiOutlineTrash /> Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className={`self-start p-5 md:sticky md:top-24 lg:p-6 ${card}`}>
            <h2 className="text-2xl">Order summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping ? money(shipping) : "Free"}</dd></div>
              <div className="flex justify-between border-t border-gold/30 pt-3 text-base font-medium text-gold-dark"><dt>Total</dt><dd>{money(total)}</dd></div>
            </dl>
            <Link to="/checkout" className="btn mt-5 w-full bg-gold text-white hover:bg-gold-dark">Proceed to checkout</Link>
            <Link to="/products" className="btn mt-3 w-full border border-gold text-gold-dark hover:bg-gold hover:text-white">Continue shopping</Link>
            <button onClick={() => { clearCart(); toast.success("Cart cleared"); }} className="mt-4 w-full text-center text-sm font-medium text-gold-dark hover:underline">Clear cart</button>
          </aside>
        </div>
      )}
    </section>
  );
}