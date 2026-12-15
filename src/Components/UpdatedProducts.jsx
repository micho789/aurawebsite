import { Link } from "react-router-dom";
import ProductItem from "./ProductItem";

export default function UpdatedProducts({ title, subtitle, products, linkTo = "/products", linkLabel = "View all" }) {
  if (!products.length) return null;
  return (
    <section className="container-x py-14 md:py-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="section-title text-gold">{title}</h2>
          {subtitle && <p className="mt-2 max-w-md text-muted">{subtitle}</p>}
        </div>
        {linkTo && <Link to={linkTo} className="btn shrink-0 bg-gold !px-5 !py-2.5 text-white hover:bg-gold-dark">{linkLabel}</Link>}
      </div>
      <div className="grid grid-cols-2 gap-3 max-[359px]:grid-cols-1 sm:gap-4 md:gap-6 lg:grid-cols-4">
        {products.map((p) => <ProductItem key={p.id} product={p} />)}
      </div>
    </section>
  );
}