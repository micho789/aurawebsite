import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useToken } from "../Context/TokenContext";

/** Guards routes that need a signed-in user. Guests are sent to Login and returned afterwards. */
export default function ProductRoutes({ children }) {
  const { isAuthenticated } = useToken();
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children || <Outlet />;
}
