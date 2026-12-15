import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { HiArrowLeft, HiArrowRight, HiOutlineShoppingBag } from "react-icons/hi";

function SliderCard({ p }) {
  return (
    <Link
      to={`/products/${p.id}`}
      className="group w-52 flex-none snap-start rounded-3xl border border-gold/30 bg-white p-2.5 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.25)] transition duration-300 hover:border-gold hover:shadow-[0_25px_50px_-15px_rgba(0,0,0,0.3)] sm:w-56 md:w-60 lg:w-[calc((100%-3rem)/4)]"
    >
      <div className="relative overflow-hidden rounded-2xl bg-mist">
        <img src={p.image} alt={`${p.name} by ${p.brand}`} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
        {p.discount && <span className="absolute left-3 top-3 rounded-full bg-gold-dark px-2.5 py-1 text-[11px] text-white">-{p.discount}%</span>}
        <span aria-hidden className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-gold text-white"><HiOutlineShoppingBag size={15} /></span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 px-1 pb-1">
        <div className="min-w-0">
          <h3 className="truncate font-display text-lg text-ink transition group-hover:text-gold-dark">{p.name}</h3>
          <p className="text-xs text-muted">{p.brand}</p>
        </div>
        <div className="text-right text-sm font-medium text-gold-dark">
          ${p.price}
          {p.oldPrice && <span className="block text-xs font-normal text-muted line-through">${p.oldPrice}</span>}
        </div>
      </div>
    </Link>
  );
}

// Auto-sliding product row. Title + arrows + "View all" share the same line.
export default function ProductSlider({ title, subtitle, products, viewAllTo, tabs, interval = 3500 }) {
  const track = useRef(null);
  const paused = useRef(false);

  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir > 0 && atEnd) return el.scrollTo({ left: 0, behavior: "smooth" });
    if (dir < 0 && el.scrollLeft <= 4) return el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    const card = el.firstElementChild;
    el.scrollBy({ left: dir * ((card ? card.offsetWidth : 240) + 16), behavior: "smooth" });
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!paused.current && !document.hidden) go(1); }, interval);
    return () => clearInterval(id);
  }, [interval, products]);

  const hold = () => { paused.current = true; };
  const release = () => { paused.current = false; };

  return (
    <section className="container-x py-10 md:py-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="section-title text-gold">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => go(-1)} aria-label="Previous" className="hidden h-10 w-10 place-items-center rounded-full border border-gold text-gold-dark transition hover:bg-gold hover:text-white sm:grid"><HiArrowLeft /></button>
          <button onClick={() => go(1)} aria-label="Next" className="hidden h-10 w-10 place-items-center rounded-full border border-gold text-gold-dark transition hover:bg-gold hover:text-white sm:grid"><HiArrowRight /></button>
          {viewAllTo && <Link to={viewAllTo} className="btn bg-gold !px-5 !py-2.5 text-white hover:bg-gold-dark">View all <HiArrowRight /></Link>}
        </div>
      </div>

      {tabs}

      {products.length === 0 ? (
        <p className="rounded-2xl bg-mist py-12 text-center text-muted">No perfumes here yet.</p>
      ) : (
        <div
          ref={track}
          onMouseEnter={hold} onMouseLeave={release} onFocus={hold} onBlur={release}
          onTouchStart={hold} onTouchEnd={() => setTimeout(release, 4000)}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-1"
        >
          {products.map((p) => <SliderCard key={p.id} p={p} />)}
        </div>
      )}
    </section>
  );
}