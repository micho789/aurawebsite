
import { Helmet } from "react-helmet";
import { Link, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineSearch, HiOutlineChevronDown, HiArrowRight } from "react-icons/hi";
import MainSlider from "../Components/MainSlider";
import UpdatedProducts from "../Components/UpdatedProducts";
import ProductSlider from "../Components/ProductSlider";
import { products, brands, categories, getProduct } from "../data/products";
import { getBrandLogo } from "../data/brandlogos";
import { scents, hasScent } from "../data/scents";

// one field inside the floating search bar
function SearchSelect({ label, hint, value, onChange, children }) {
  return (
    <label className="relative flex flex-1 cursor-pointer flex-col px-5 py-2 text-left">
      <span className="text-sm font-bold text-gold-dark">{label}</span>
      <span className="text-[11px] text-muted">{value || hint}</span>
      <HiOutlineChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gold-dark" size={14} />
      <select value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" aria-label={label}>
        <option value="">{hint}</option>
        {children}
      </select>
    </label>
  );
}

// twinkling dots around the bottle: [left %, top %, delay s]
const sparkles = [[8, 20, 0], [90, 14, 0.8], [96, 55, 1.6], [2, 62, 2.2], [20, 90, 1.1], [80, 88, 0.4]];
// spray puffs rising from the bottle cap: [horizontal drift px, delay s]
const puffs = [[-50, 0], [-20, 0.8], [10, 1.6], [40, 2.4], [70, 3.2]];

export default function Home() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [scent, setScent] = useState(scents[0]);

  const featured = products.filter((p) => p.rating >= 4.7).slice(0, 4);
  const arrivals = products.filter((p) => p.isNew).slice(0, 4);
  const best = products.filter((p) => p.isBestSeller);
  const gifts = products.filter((p) => p.isGiftSet);
  const scentProducts = useMemo(() => products.filter((p) => hasScent(p, scent)), [scent]);

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Enter a valid email address");
    toast.success("Thank you for subscribing");
    setEmail("");
  };

  const search = (e) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (brand) q.set("brand", brand);
    if (category) q.set("category", category);
    if (price) q.set("price", price);
    navigate(`/products?${q.toString()}`);
  };

  const sideA = getProduct(5);
  const sideB = getProduct(3);

  return (
    <>
      <Helmet><title>Aura Perfumes</title><meta name="description" content="Shop fine fragrance from Dior, Chanel, Tom Ford and more at Aura." /></Helmet>

      {/* HERO: sits under the transparent navbar (-mt-20 = navbar height) */}
      <section className="relative -mt-20 overflow-hidden bg-gradient-to-br from-peach via-cream to-gold/40 pb-28 pt-28 md:pb-36">
        {/* slowly rotating rings */}
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2">
          <div className="spin-slow h-[440px] w-[440px] rounded-full border border-dashed border-gold/50 md:h-[680px] md:w-[680px]" />
        </div>
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2">
          <div className="spin-slow-rev h-[320px] w-[320px] rounded-full border border-gold/60 md:h-[500px] md:w-[500px]" />
        </div>

        <div className="container-x relative text-center">
          <h1 className="hero-rise relative font-display text-5xl leading-[1.05] text-ink md:text-7xl lg:text-8xl">
            The scent you are<br className="hidden md:block" /> remembered by
          </h1>

          <div className="relative mx-auto -mt-4 h-72 w-56 md:-mt-24 md:h-[26rem] md:w-72">
            {/* sparkles */}
            {sparkles.map(([l, t, d], i) => (
              <span key={i} aria-hidden className="sparkle absolute h-2 w-2 rounded-full bg-gold shadow-[0_0_14px_3px_rgba(197,164,109,0.7)]" style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${d}s` }} />
            ))}
            {/* spray mist rising from the cap */}
            {puffs.map(([dx, d], i) => (
              <span key={i} aria-hidden className="mist absolute left-1/2 top-4 z-20 h-10 w-10 rounded-full bg-white/80 blur-xl" style={{ "--dx": `${dx}px`, animationDelay: `${d}s` }} />
            ))}

            {/* main bottle */}
            <img src={getProduct(15).gallery[2]} alt="Aventus by Creed" className="bottle-float relative z-10 h-full w-full rounded-[2rem] object-cover shadow-2xl" />

            {/* floating side cards (large screens) */}
            {sideA && (
              <div className="absolute -left-40 top-24 z-10 hidden lg:block">
                <Link to={`/products/${sideA.id}`} className="float-a block -rotate-6 rounded-2xl border-4 border-white bg-white shadow-xl">
                  <img src={sideA.gallery[1]} alt={sideA.name} className="h-40 w-32 rounded-xl object-cover" />
                  <span className="block px-2 py-1.5 text-left font-display text-sm text-gold-dark">{sideA.name}</span>
                </Link>
              </div>
            )}
            {sideB && (
              <div className="absolute -right-40 top-4 z-10 hidden lg:block">
                <Link to={`/products/${sideB.id}`} className="float-b block rotate-6 rounded-2xl border-4 border-white bg-white shadow-xl">
                  <img src={sideB.gallery[1]} alt={sideB.name} className="h-40 w-32 rounded-xl object-cover" />
                  <span className="block px-2 py-1.5 text-left font-display text-sm text-gold-dark">{sideB.name}</span>
                </Link>
              </div>
            )}
          </div>

          <div className="absolute bottom-0 left-0 hidden w-32 rounded-xl border border-gold px-4 py-3 text-left lg:block">
            <span className="block text-xs text-muted">More</span>
            <span className="block font-display text-3xl text-gold-dark">{brands.length}+</span>
            <span className="block text-xs text-muted">Brands</span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/products" className="btn bg-gold text-white hover:bg-gold-dark">Shop perfumes</Link>
            <Link to="/brands" className="btn border border-gold text-gold-dark hover:bg-gold hover:text-white">Explore brands</Link>
          </div>
        </div>
      </section>

      {/* FLOATING SEARCH BAR */}
      <form onSubmit={search} className="container-x relative z-20 -mt-12">
        <div className="mx-auto flex max-w-4xl flex-col gap-2 rounded-3xl border border-gold/40 bg-white p-3 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] md:flex-row md:items-center md:rounded-full md:p-2.5">
          <SearchSelect label="Brand" hint="Select brand" value={brand} onChange={setBrand}>
            {brands.map((b) => <option key={b} value={b}>{b}</option>)}
          </SearchSelect>
          <span className="hidden h-8 w-px bg-gold/40 md:block" />
          <SearchSelect label="Item" hint="Select item" value={category} onChange={setCategory}>
            {categories.map((c) => <option key={c.name} value={c.name}>{c.label}</option>)}
          </SearchSelect>
          <span className="hidden h-8 w-px bg-gold/40 md:block" />
          <SearchSelect label="Price" hint="Range price" value={price} onChange={setPrice}>
            <option value="0-100">Under $100</option>
            <option value="100-200">$100 – $200</option>
            <option value="200-400">$200 – $400</option>
            <option value="400-">Over $400</option>
          </SearchSelect>
          <button type="submit" aria-label="Search perfumes" className="grid h-12 w-full shrink-0 place-items-center rounded-full bg-gold text-white transition hover:bg-gold-dark md:w-12">
            <HiOutlineSearch size={20} />
          </button>
        </div>
      </form>

      <MainSlider />

      {/* SHOP BY BRAND */}
      <section className="py-10 md:py-14">
        <div className="container-x mb-6 flex items-end justify-between gap-4">
          <h2 className="section-title text-gold">Shop by brand</h2>
          <Link to="/brands" className="btn bg-gold !px-5 !py-2.5 text-white hover:bg-gold-dark">View all <HiArrowRight /></Link>
        </div>
        <div className="marquee-wrap no-scrollbar">
          <div className="marquee-track">
            {[...brands, ...brands].map((b, i) => {
              const logo = getBrandLogo(b);
              const copy = i >= brands.length; // second copy only exists for the seamless loop
              return (
                <button
                  key={`${b}-${i}`}
                  onClick={() => navigate(`/products?brand=${encodeURIComponent(b)}`)}
                  aria-label={b}
                  aria-hidden={copy}
                  tabIndex={copy ? -1 : 0}
                  className="mr-4 grid h-24 w-44 flex-none place-items-center rounded-2xl border border-transparent bg-mist px-6 transition hover:border-gold hover:bg-gold/10"
                >
                  {logo
                    ? <img src={logo} alt={copy ? "" : `${b} logo`} loading="lazy" className="max-h-12 max-w-[75%] object-contain mix-blend-multiply" />
                    : <span className="font-display text-lg tracking-wide text-gold-dark">{b}</span>}
                </button>
              );
            })}
          </div>
        </div>
      </section>


      {/* BEST SELLING: auto slider, View all in the title row */}
      <ProductSlider title="Best selling" subtitle="The ones customers reorder." products={best} viewAllTo="/products" />

      {/* SHOP BY SCENT */}
      <ProductSlider
        key={scent}
        title="Shop by scent"
        subtitle={`${scentProducts.length} ${scent.toLowerCase()} perfumes`}
        products={scentProducts}
        viewAllTo={`/products?scent=${scent}`}
        tabs={
          <div role="tablist" aria-label="Scent" className="mb-6 flex flex-wrap gap-2">
            {scents.map((s) => (
              <button
                key={s}
                role="tab"
                aria-selected={s === scent}
                onClick={() => setScent(s)}
                className={`rounded-full border px-5 py-2 text-sm transition ${s === scent ? "border-gold bg-gold text-white" : "border-gold/40 bg-white text-gold-dark hover:bg-gold/10"}`}
              >
                {s}
              </button>
            ))}
          </div>
        }
      />


      <UpdatedProducts title="Featured perfumes" subtitle="Our highest-rated bottles." products={featured} />
      <UpdatedProducts title="New arrivals" subtitle="Just landed this season." products={arrivals} />

      {/* GIFT SETS  */}
      {gifts.length > 0 && (
        <ProductSlider title="Gift sets" subtitle="Ready to wrap, ready to give." products={gifts} viewAllTo="/products?category=Gift%20Sets" />
      )}


      {/* COLLECTIONS */}
      <section className="container-x py-14 md:py-20">
        <h2 className="section-title mb-8">Our collections</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link key={c.name} to={`/products?category=${c.name}`} className="group rounded-3xl border border-transparent bg-mist p-7 transition hover:border-gold hover:bg-gold/10">
              <h3 className="font-display text-2xl group-hover:text-gold-dark">{c.label}</h3>
              <p className="mt-1 text-sm text-muted">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>



    </>
  );
}