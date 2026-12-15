import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { useSearchParams } from "react-router-dom";
import ProductItem from "../Components/ProductItem";
import { products, brands, categories } from "../data/products";

const maxPrice = Math.max(...products.map((p) => p.price));

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState(maxPrice);
  const [sort, setSort] = useState("");
  const brand = params.get("brand") || "";
  const category = params.get("category") || "";

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  };
  const reset = () => { setParams({}); setSearch(""); setPrice(maxPrice); setSort(""); };

  const visible = useMemo(() => {
    const list = products.filter((p) =>
      p.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!brand || p.brand === brand) && (!category || p.category === category) && p.price <= price
    );
    if (sort === "asc") list.sort((a, b) => a.price - b.price);
    if (sort === "desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [search, brand, category, price, sort]);

  return (
    <section className="container-x py-10 md:py-14">
      <Helmet><title>All perfumes | Aura</title></Helmet>
      <h1 className="text-4xl text-gold-dark md:text-5xl">All perfumes</h1>
      <p className="mt-2 text-muted">{visible.length} {visible.length === 1 ? "fragrance" : "fragrances"}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-5 self-start rounded-3xl border border-gold/30 bg-white p-5 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.25)]" aria-label="Filters">
          <div>
            <label htmlFor="search" className="mb-1 block px-2 text-sm font-bold text-gold-dark">Search by name</label>
            <input id="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="e.g. Oud" className="field border-gold focus:border-gold-dark" />
          </div>
          <div>
            <label htmlFor="brand" className="mb-1 block px-2 text-sm font-bold text-gold-dark">Brand</label>
            <select id="brand" value={brand} onChange={(e) => setFilter("brand", e.target.value)} className="field border-gold focus:border-gold-dark">
              <option value="">All brands</option>
              {brands.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="category" className="mb-1 block px-2 text-sm font-bold text-gold-dark">Category</label>
            <select id="category" value={category} onChange={(e) => setFilter("category", e.target.value)} className="field border-gold focus:border-gold-dark">
              <option value="">All categories</option>
              {categories.map((c) => <option key={c.name} value={c.name}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="price" className="mb-1 block px-2 text-sm font-bold text-gold-dark">Up to ${price}</label>
            <input id="price" type="range" min="80" max={maxPrice} step="5" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-[#C5A46D]" />
          </div>
          <div>
            <label htmlFor="sort" className="mb-1 block px-2 text-sm font-bold text-gold-dark">Sort by price</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="field border-gold focus:border-gold-dark">
              <option value="">Featured</option>
              <option value="asc">Low to high</option>
              <option value="desc">High to low</option>
            </select>
          </div>
          <button onClick={reset} className="btn w-full border border-gold text-gold-dark hover:bg-gold hover:text-white">Clear filters</button>
        </aside>

        {visible.length ? (
          <div className="grid grid-cols-2 gap-4 md:gap-6 xl:grid-cols-3">
            {visible.map((p) => <ProductItem key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-gold p-12 text-center">
            <h2 className="text-2xl">No perfumes match your filters</h2>
            <p className="mt-2 text-muted">Try a different search or widen the price range.</p>
            <button onClick={reset} className="btn mt-5 bg-gold text-white hover:bg-gold-dark">Clear filters</button>
          </div>
        )}
      </div>
    </section>
  );
}