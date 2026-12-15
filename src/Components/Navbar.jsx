import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Dropdown } from "flowbite-react";
import toast from "react-hot-toast";
import { HiOutlineHeart, HiOutlineShoppingBag, HiOutlineUser, HiMenu, HiX } from "react-icons/hi";
import { useToken } from "../Context/TokenContext";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import logo from "../assets/aura-logo-navbar.png";

const links = [["/", "Home"], ["/products", "Products"], ["/categories", "Categories"], ["/brands", "Brands"], ["/sales", "Sale"]];

// round white chip for icons (stays readable over the gradient hero and over page content)
const chip = "grid h-10 w-10 place-items-center rounded-full bg-white/90 text-gold-dark backdrop-blur transition hover:bg-gold hover:text-white";

const CountIcon = ({ to, label, count, children }) => (
  <Link to={to} aria-label={`${label}, ${count} items`} className={`relative ${chip}`}>
    {children}
    {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold-dark px-1 text-[11px] text-white">{count}</span>}
  </Link>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useToken();
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  // close the mobile menu on any route change
  useEffect(() => { setOpen(false); }, [pathname]);

  // while the menu is open: a tap/click anywhere outside it (or Esc) closes it
  useEffect(() => {
    if (!open) return;
    const outside = (e) => {
      if (menuRef.current?.contains(e.target) || toggleRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
    toast.success("You have signed out");
  };

  const pillLink = ({ isActive }) =>
    `rounded-full px-4 py-1.5 text-[13px] transition-colors ${isActive ? "bg-white font-medium text-gold-dark" : "text-white hover:bg-white/20"}`;

  return (
    <header className="sticky top-0 z-40">
      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="Aura Perfumes - Home" className="flex shrink-0 items-center rounded-full bg-white/90 px-4 py-1.5 backdrop-blur">
          <img src={logo} alt="Aura Perfumes" className="h-8 w-auto md:h-9" />
        </Link>

        {/* floating gold pill */}
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-gold p-1.5 shadow-lg md:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={pillLink}>{label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <CountIcon to="/wishlist" label="Wishlist" count={wishCount}><HiOutlineHeart size={20} /></CountIcon>
              <CountIcon to="/cart" label="Cart" count={cartCount}><HiOutlineShoppingBag size={20} /></CountIcon>
              <div className="hidden md:block">
                <Dropdown arrowIcon={false} inline label={<span className={chip} aria-label="Account menu"><HiOutlineUser size={20} /></span>}>
                  <Dropdown.Header><span className="block text-sm">{user.name}</span><span className="block truncate text-xs text-muted">{user.email}</span></Dropdown.Header>
                  <Dropdown.Item as={Link} to="/orders">My orders</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/wishlist">Wishlist</Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
                </Dropdown>
              </div>
            </>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <NavLink to="/login" className="rounded-full bg-white/90 px-5 py-2 text-sm font-medium text-gold-dark backdrop-blur transition hover:bg-white">Login</NavLink>
              <Link to="/register" className="btn bg-gold !px-5 !py-2 text-white hover:bg-gold-dark">Register</Link>
            </div>
          )}
          <button
            ref={toggleRef}
            className="grid h-10 w-10 place-items-center rounded-full bg-gold text-white md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <HiX size={22} /> : <HiMenu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav ref={menuRef} aria-label="Mobile" className="container-x md:hidden">
          <div className="flex flex-col rounded-3xl bg-gold p-3 text-white shadow-xl">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-full px-4 py-3 ${isActive ? "bg-white font-medium text-gold-dark" : ""}`}>{label}</NavLink>
            ))}
            {isAuthenticated ? (
              <>
                <NavLink to="/orders" onClick={() => setOpen(false)} className="px-4 py-3">My orders</NavLink>
                <button onClick={handleLogout} className="px-4 py-3 text-left">Logout ({user.name})</button>
              </>
            ) : (
              <>
                <NavLink to="/login" onClick={() => setOpen(false)} className="px-4 py-3">Login</NavLink>
                <NavLink to="/register" onClick={() => setOpen(false)} className="px-4 py-3">Register</NavLink>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}