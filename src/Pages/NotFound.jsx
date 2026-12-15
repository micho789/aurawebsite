import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-x py-28 text-center">
      <Helmet><title>Page not found | Aura</title></Helmet>
      <p className="font-display text-8xl text-gold">404</p>
      <h1 className="mt-2 text-4xl">This page has faded away</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">The address may be mistyped or the page may have moved.</p>
      <Link to="/" className="btn-gold text-white mt-8">Return home</Link>
    </section>
  );
}
