import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { TokenProvider } from "./Context/TokenContext";
import { CartProvider } from "./Context/CartContext";
import { WishlistProvider } from "./Context/WishlistContext";
import MainLayout from "./Pages/MainLayout";
import ProductRoutes from "./Components/ProductRoutes";
import Loader from "./Components/Loader";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import NotFound from "./Pages/NotFound";

const ProductDetails = lazy(() => import("./Pages/ProductDetails"));
const Categories = lazy(() => import("./Pages/Categories"));
const Brands = lazy(() => import("./Pages/Brands"));
const Cart = lazy(() => import("./Pages/Cart"));
const Wishlist = lazy(() => import("./Pages/Wishlist"));
const Checkout = lazy(() => import("./Pages/Chechout"));
const AllOrders = lazy(() => import("./Pages/AllOrders"));
const ForgetPassword = lazy(() => import("./Pages/ForgetPassword"));
const Sales = lazy(() => import("./Pages/Sales"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "products", element: <Products /> },
      { path: "products/:id", element: <ProductDetails /> },
      { path: "categories", element: <Categories /> },
      { path: "brands", element: <Brands /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forget-password", element: <ForgetPassword /> },
      { path: "sales", element: <Sales /> },
      {
        element: <ProductRoutes />,
        children: [
          { path: "cart", element: <Cart /> },
          { path: "wishlist", element: <Wishlist /> },
          { path: "checkout", element: <Checkout /> },
          { path: "orders", element: <AllOrders /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return (
    <TokenProvider>
      <CartProvider>
        <WishlistProvider>
          <Suspense fallback={<Loader fullScreen />}>
            <RouterProvider router={router} />
          </Suspense>
          <Toaster position="top-center" toastOptions={{ style: { borderRadius: 0, background: "#171717", color: "#fff" } }} />
        </WishlistProvider>
      </CartProvider>
    </TokenProvider>
  );
}
