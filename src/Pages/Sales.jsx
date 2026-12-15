import { useState } from "react";
import { Helmet } from "react-helmet";
import ProductItem from "../Components/ProductItem";
import { products } from "../data/products";

const tiers = [
  { label: "All sale", min: 0 },
  { label: "20% and up", min: 20 },
  { label: "25% and up", min: 25 },
];

export default function Sales() {
  const [min, setMin] = useState(0);
  const onSale = products.filter((p) => p.discount).sort((a, b) => b.discount - a.discount);
  const visible = onSale.filter((p) => p.discount >= min);

  return (
    <>
      <Helmet><title>Sale | Aura</title></Helmet>
      <section className="rounded-b-[2.5rem] bg-gradient-to-br from-gold to-gold-dark py-14 text-center text-white">
        <div className="container-x">
          <p className="text-sm tracking-widest text-white/90">LIMITED TIME</p>
          <h1 className="mt-2 text-5xl text-white md:text-6xl">The Aura Sale</h1>
          <p className="mx-auto mt-3 max-w-md text-white/90">Up to {Math.max(...onSale.map((p) => p.discount))}% off selected fragrances.</p>
        </div>
      </section>

      <section className="container-x py-10 md:py-14">
        <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by discount">
          {tiers.map((t) => (
            <button key={t.min} onClick={() => setMin(t.min)} aria-pressed={min === t.min}
              className={`rounded-full border px-5 py-2 text-sm transition ${min === t.min ? "border-gold bg-gold text-white" : "border-gold/40 text-gold-dark hover:bg-gold/10"}`}>
              {t.label}
            </button>
          ))}
          <span className="ml-auto text-sm font-medium text-gold-dark">{visible.length} fragrances</span>
        </div>
        <div className="grid grid-cols-2 gap-3 max-[359px]:grid-cols-1 sm:gap-4 md:gap-6 lg:grid-cols-4">
          {visible.map((p) => <ProductItem key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
}