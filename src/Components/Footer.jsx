
// import { Link } from "react-router-dom";
// import { FaInstagram, FaFacebookF, FaPinterestP, FaTiktok } from "react-icons/fa";

// const socials = [[FaInstagram, "Instagram"], [FaFacebookF, "Facebook"], [FaTiktok, "TikTok"]];

// export default function Footer() {
//   return (
//     <footer className="rounded-t-[2.5rem] bg-ink text-neutral-300">
//       {/* mobile: brand on top, Shop + Account side by side. desktop: 4 columns */}
//       <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4 md:gap-10">
//         <div className="col-span-2">
//           <span className="font-display text-3xl tracking-[0.3em] text-white">AURA</span>
//           <p className="mt-4 max-w-sm text-sm text-neutral-400">Fine fragrance from the world's great houses and our own atelier, delivered with care.</p>
//           <div className="mt-5 flex flex-wrap gap-3">
//             {socials.map(([Icon, label]) => (
//               <a key={label} href="#top" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-neutral-700 transition hover:bg-white hover:text-ink"><Icon /></a>
//             ))}
//           </div>
//         </div>

//         <nav aria-label="Shop" className="flex flex-col gap-2 text-sm">
//           <h3 className="mb-2 font-display text-xl text-white">Shop</h3>
//           <Link to="/products" className="hover:text-white">All perfumes</Link>
//           <Link to="/categories" className="hover:text-white">Categories</Link>
//           <Link to="/brands" className="hover:text-white">Brands</Link>
//           <Link to="/sales" className="hover:text-white">Sale</Link>
//         </nav>

//         <nav aria-label="Account" className="flex flex-col gap-2 text-sm">
//           <h3 className="mb-2 font-display text-xl text-white">Account</h3>
//           <Link to="/orders" className="hover:text-white">My orders</Link>
//           <Link to="/wishlist" className="hover:text-white">Wishlist</Link>
//           <Link to="/cart" className="hover:text-white">Cart</Link>
//         </nav>
//       </div>
//       <div className="border-t border-neutral-800 py-5 text-center text-xs text-neutral-500">© {new Date().getFullYear()} Aura Perfumes</div>
//     </footer>
//   );
// }



import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaPinterestP, FaTiktok } from "react-icons/fa";

const socials = [[FaInstagram, "Instagram"], [FaFacebookF, "Facebook"], [FaTiktok, "TikTok"]];

export default function Footer() {
  return (
    <footer className="rounded-t-[2.5rem] bg-gold text-white">
      {/* mobile: brand on top, Shop + Account side by side. desktop: 4 columns */}
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4 md:gap-10">
        <div className="col-span-2">
          <span className="font-display text-3xl tracking-[0.3em] text-white">AURA</span>
          <p className="mt-4 max-w-sm text-sm text-white/90">Fine fragrance from the world's great houses and our own atelier, delivered with care.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {socials.map(([Icon, label]) => (
              <a key={label} href="#top" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/60 transition hover:bg-white hover:text-gold-dark"><Icon /></a>
            ))}
          </div>
        </div>

        <nav aria-label="Shop" className="flex flex-col gap-2 text-sm">
          <h3 className="mb-2 font-display text-xl text-white">Shop</h3>
          <Link to="/products" className="hover:underline">All perfumes</Link>
          <Link to="/categories" className="hover:underline">Categories</Link>
          <Link to="/brands" className="hover:underline">Brands</Link>
          <Link to="/sales" className="hover:underline">Sale</Link>
        </nav>

        <nav aria-label="Account" className="flex flex-col gap-2 text-sm">
          <h3 className="mb-2 font-display text-xl text-white">Account</h3>
          <Link to="/orders" className="hover:underline">My orders</Link>
          <Link to="/wishlist" className="hover:underline">Wishlist</Link>
          <Link to="/cart" className="hover:underline">Cart</Link>
        </nav>
      </div>
      <div className="border-t border-white/30 py-5 text-center text-xs text-white/90">© {new Date().getFullYear()} Aura Perfumes</div>
    </footer>
  );
}