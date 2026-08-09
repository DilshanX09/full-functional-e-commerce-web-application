import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import LoadingView from "../views/Loading.view";

export const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isLoggedIn, isInitializing } = useUser();
  if (isInitializing) return <LoadingView />;
  if (isLoggedIn) return <Navigate to="/" replace />;
  return <>{children}</>;
};
