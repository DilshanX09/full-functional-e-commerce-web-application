import { Navigate } from "react-router-dom";
import LoadingView from "../views/Loading.view";
import { useUser } from "../context/UserContext";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isLoggedIn, isInitializing } = useUser();
  if (isInitializing) return <LoadingView />;
  if (!isLoggedIn) return <Navigate to="/users/authenticate" replace />;
  return <>{children}</>;
};
