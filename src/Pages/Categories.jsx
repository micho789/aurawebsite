
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import { categories, products } from "../data/products";

export default function Categories() {
  return (
    <section className="container-x py-10 md:py-14">
      <Helmet><title>Categories | Aura</title></Helmet>
      <h1 className="text-4xl text-gold-dark md:text-5xl">Categories</h1>
      <p className="mt-2 text-muted">Find a fragrance family that suits you.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {categories.map((c) => {
          const items = products.filter((p) => p.category === c.name);
          return (
            <Link
              key={c.name}
              to={`/products?category=${encodeURIComponent(c.name)}`}
              className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-[0_15px_40px_-15px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_25px_50px_-15px_rgba(0,0,0,0.3)]"
            >
              <div className="flex gap-1 bg-mist p-2">
                {items.length === 0 && <div className="aspect-[4/3] w-full rounded-2xl bg-gold/10" />}
                {items.slice(0, 3).map((p) => (
                  <img key={p.id} src={p.image} alt="" loading="lazy" className="aspect-[4/5] w-1/3 rounded-2xl object-cover" />
                ))}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-2xl transition group-hover:text-gold-dark">{c.label}</h2>
                <p className="mt-1 text-sm text-muted">{c.blurb}</p>
                <div className="mt-4 flex items-center justify-between pt-1 text-sm">
                  <span className="rounded-full bg-gold/15 px-3 py-1 font-medium text-gold-dark">{items.length} {items.length === 1 ? "product" : "products"}</span>
                  <span className="flex items-center gap-1 font-medium text-gold-dark transition group-hover:gap-2">Shop now <HiArrowRight /></span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

