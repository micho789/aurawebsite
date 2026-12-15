
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useParams } from "react-router-dom";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { getProduct, products } from "../data/products";
import { money, useProductActions } from "../Components/ProductItem";
import ProductSlider from "../Components/ProductSlider";
import { useWishlist } from "../Context/WishlistContext";
import { useToken } from "../Context/TokenContext";

const card = "rounded-3xl border border-gold/30 bg-white shadow-[0_25px_70px_-20px_rgba(0,0,0,0.25)]";

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProduct(id);
  const [image, setImage] = useState(0);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const { add, wish } = useProductActions();
  const { isWished } = useWishlist();
  const { isAuthenticated } = useToken();

  useEffect(() => { setImage(0); setQty(1); setSize(product?.sizes[0] || ""); }, [id]); // eslint-disable-line

  if (!product) {
    return (
      <section className="container-x py-24 text-center">
        <h1 className="text-4xl">Perfume not found</h1>
        <Link to="/products" className="btn mt-6 bg-gold text-white hover:bg-gold-dark">Back to products</Link>
      </section>
    );
  }
  const wished = isAuthenticated && isWished(product.id);
  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand)).slice(0, 8);

  return (
    <>
      <Helmet><title>{`${product.name} | Aura`}</title><meta name="description" content={product.description} /></Helmet>
      <section className="container-x grid gap-6 py-10 md:grid-cols-2 md:gap-8 md:py-14">
        {/* gallery */}
        <div className={`self-start p-3 sm:p-4 ${card}`}>
          <img src={product.gallery[image]} alt={`${product.name} by ${product.brand}`} className="aspect-[4/5] w-full rounded-2xl bg-mist object-cover" />
          <div className="mt-3 flex gap-3">
            {product.gallery.map((src, i) => (
              <button
                key={i}
                onClick={() => setImage(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === image}
                className={`w-16 overflow-hidden rounded-xl border-2 transition sm:w-20 ${i === image ? "border-gold" : "border-transparent hover:border-gold/50"}`}
              >
                <img src={src} alt="" className="aspect-[4/5] w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* details */}
        <div className={`p-5 sm:p-6 lg:p-8 ${card}`}>
          <Link to={`/products?brand=${encodeURIComponent(product.brand)}`} className="text-sm font-bold text-gold-dark hover:underline">{product.brand}</Link>
          <h1 className="mt-1 text-4xl md:text-5xl">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-2xl font-medium text-gold-dark">
              {product.oldPrice && <span className="mr-2 text-lg font-normal text-muted line-through">{money(product.oldPrice)}</span>}
              {money(product.price)}
            </span>
            <span className="flex items-center gap-1 text-sm text-muted"><FaStar className="text-gold" />{product.rating}</span>
            <Link to={`/products?category=${product.category}`} className="rounded-full border border-gold px-3 py-0.5 text-xs text-gold-dark transition hover:bg-gold hover:text-white">{product.category}</Link>
          </div>
          <p className="mt-5 max-w-prose leading-relaxed">{product.description}</p>

          <fieldset className="mt-6">
            <legend className="mb-2 text-sm font-bold text-gold-dark">Size</legend>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                  className={`rounded-full border px-5 py-2 text-sm transition ${size === s ? "border-gold bg-gold text-white" : "border-gold/40 text-gold-dark hover:bg-gold/10"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <dl className="mt-6 grid gap-4 border-y border-gold/30 py-5 text-sm sm:grid-cols-3">
            {[["Top notes", product.notes.top], ["Heart notes", product.notes.middle], ["Base notes", product.notes.base]].map(([label, list]) => (
              <div key={label}>
                <dt className="font-bold text-gold-dark">{label}</dt>
                <dd className="mt-1 font-display text-lg text-ink">{list.join(", ")}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-gold" role="group" aria-label="Quantity">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="h-12 w-11 rounded-full text-gold-dark transition hover:bg-gold hover:text-white">−</button>
              <span className="w-10 text-center" aria-live="polite">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity" className="h-12 w-11 rounded-full text-gold-dark transition hover:bg-gold hover:text-white">+</button>
            </div>
            <button onClick={() => add(product, qty, size)} className="btn h-12 flex-1 bg-gold text-white hover:bg-gold-dark sm:flex-none">Add to cart</button>
            <button onClick={() => wish(product)} aria-pressed={wished} className="btn h-12 w-full border border-gold text-gold-dark hover:bg-gold hover:text-white sm:w-auto">
              {wished ? <FaHeart /> : <FaRegHeart />} {wished ? "Saved" : "Add to wishlist"}
            </button>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <ProductSlider title="You may also like" products={related} viewAllTo={`/products?category=${product.category}`} />
      )}
    </>
  );
}