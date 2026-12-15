import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { useMemo } from "react";
import { Badge } from "flowbite-react";
import { useToken } from "../Context/TokenContext";
import { readOrders } from "../Context/CartContext";
import { money } from "../Components/ProductItem";

// Demo only: status advances with the age of the order so every state can be seen.
const statusFor = (order) => {
  const minutes = (Date.now() - new Date(order.date).getTime()) / 60000;
  return minutes < 2 ? "Pending" : minutes < 5 ? "Processing" : "Delivered";
};
const color = { Pending: "warning", Processing: "info", Delivered: "success" };

export default function AllOrders() {
  const { user } = useToken();
  const orders = useMemo(() => readOrders(user.email), [user.email]);

  return (
    <section className="container-x py-10 md:py-14">
      <Helmet><title>My orders | Aura</title></Helmet>
      <h1 className="text-4xl md:text-5xl">My orders</h1>
      {orders.length === 0 ? (
        <div className="mt-8 border border-dashed border-neutral-300 p-14 text-center">
          <h2 className="text-2xl">No orders yet</h2>
          <p className="mt-2 text-muted">Orders you place will appear here.</p>
          <Link to="/products" className="btn-dark mt-6">Browse perfumes</Link>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {orders.map((o) => {
            const status = statusFor(o);
            return (
              <article key={o.id} className="border border-neutral-200 bg-white">
                <header className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 p-4 text-sm">
                  <div><p className="text-muted">Order</p><p className="text-ink">{o.id}</p></div>
                  <div><p className="text-muted">Date</p><p>{new Date(o.date).toLocaleDateString(undefined, { dateStyle: "medium" })}</p></div>
                  <div><p className="text-muted">Payment</p><p>{o.payment}</p></div>
                  <div><p className="text-muted">Total</p><p className="text-ink">{money(o.total)}</p></div>
                  <Badge color={color[status]}>{status}</Badge>
                </header>
                <ul className="divide-y divide-neutral-100">
                  {o.items.map((i, idx) => (
                    <li key={idx} className="flex items-center gap-4 p-4">
                      <img src={i.image} alt={i.name} className="h-20 w-16 object-cover" />
                      <div className="flex-1"><Link to={`/products/${i.id}`} className="font-display text-lg hover:text-gold-dark">{i.name}</Link><p className="text-sm text-muted">{i.brand} · {i.size} · Qty {i.quantity}</p></div>
                      <span>{money(i.price * i.quantity)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
