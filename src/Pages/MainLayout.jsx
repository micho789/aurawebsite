import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Offline } from "react-detect-offline";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Loader from "../Components/Loader";

export default function MainLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
  window.scrollTo({ top: 0, behavior: "smooth" });
}, [pathname]);
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Offline>
        <div role="alert" className="bg-ink px-4 py-2 text-center text-sm text-gold">You are offline. Some features may not work until you reconnect.</div>
      </Offline>
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<Loader />}><Outlet /></Suspense>
      </main>
      <Footer />
    </div>
  );
}
