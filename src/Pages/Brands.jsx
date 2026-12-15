import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { brands, products } from "../data/products";
import { getBrandLogo } from "../data/brandLogos";

const initials = (b) => b.split(" ").map((w) => w[0]).slice(0, 2).join("");

export default function Brands() {
  return (
    <section className="container-x py-10 md:py-14">
      <Helmet><title>Brands | Aura</title></Helmet>
      <div className="text-center">
        <h1 className="text-4xl text-gold-dark md:text-5xl">Discover premium brands</h1>
        <p className="mt-2 text-muted">The houses behind our collection.</p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
        {brands.map((b) => {
          const logo = getBrandLogo(b);
          const count = products.filter((p) => p.brand === b).length;
          return (
            <Link
              key={b}
              to={`/products?brand=${encodeURIComponent(b)}`}
              className="group flex min-w-0 flex-col items-center gap-4 rounded-3xl border border-gold/30 bg-white p-5 text-center shadow-[0_15px_40px_-15px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_25px_50px_-15px_rgba(0,0,0,0.3)] sm:p-6"
            >
              <div className="grid h-24 w-full place-items-center rounded-2xl bg-mist">
                {logo ? (
                  <img
                    src={logo}
                    alt={`${b} logo`}
                    loading="lazy"
                    className="max-h-20 max-w-[75%] object-contain mix-blend-multiply transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <span aria-hidden className="grid h-20 w-20 place-items-center rounded-full bg-gold font-display text-2xl text-white">{initials(b)}</span>
                )}
              </div>
              <div>
                <span className="block break-words font-display text-xl text-ink transition group-hover:text-gold-dark">{b}</span>
                <span className="mt-1 inline-block rounded-full bg-gold/15 px-3 py-0.5 text-xs font-medium text-gold-dark">{count} {count === 1 ? "product" : "products"}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}