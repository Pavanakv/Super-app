import { Navigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const RequireRegistration = ({ children }) => {
  const user = useStore((state) => state.user);
  if (!user?.email) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const RequireCategories = ({ children }) => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);
  if (!user?.email) {
    return <Navigate to="/" replace />;
  }
  if (!categories || categories.length < 3) {
    return <Navigate to="/categories" replace />;
  }
  return children;
};

export { RequireRegistration, RequireCategories };
