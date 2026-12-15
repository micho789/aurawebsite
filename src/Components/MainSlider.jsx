import Slider from "react-slick";
import { Link } from "react-router-dom";
import { getProduct } from "../data/products";

const slides = [
  { id: 15, title: "Aventus by Creed", text: "Smoky birch and pineapple, bottled in small batches.", to: "/products/15" },
  { id: 5, title: "Oud Wood by Tom Ford", text: "Rare oud and sandalwood for evenings that linger.", to: "/products/5" },
  { id: 19, title: "Amber Nuit by Aura Maison", text: "Our house signature, new this season.", to: "/products/19" },
];

export default function MainSlider() {
  const settings = { dots: true, arrows: false, infinite: true, autoplay: true, autoplaySpeed: 2000, pauseOnHover: true, speed: 700, fade: true };
  return (
    <section
      aria-label="Featured fragrances"
      className="mt-10 bg-gradient-to-br from-peach via-cream to-gold/30 pb-10 [&_.slick-dots_li_button:before]:!text-gold-dark [&_.slick-dots_li_button:before]:!opacity-40 [&_.slick-dots_li.slick-active_button:before]:!opacity-100"
    >
      <Slider {...settings}>
        {slides.map((s) => (
          <div key={s.id}>
            <div className="container-x grid items-center gap-6 py-10 md:grid-cols-2 md:py-14">
              <img src={getProduct(s.id).gallery[1]} alt={s.title} className="mx-auto aspect-[4/5] max-h-[420px] w-full max-w-sm rounded-3xl border-4 border-white object-cover shadow-[0_25px_70px_-20px_rgba(0,0,0,0.35)]" />
              <div className="md:pl-10">
                <h2 className="font-display text-4xl md:text-5xl">{s.title}</h2>
                <p className="mt-3 max-w-sm text-muted">{s.text}</p>
                <Link to={s.to} className="btn mt-6 bg-gold text-white hover:bg-gold-dark">Discover</Link>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}