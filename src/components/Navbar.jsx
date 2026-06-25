import { NavLink, useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const Navbar = () => {
  const resetStore = useStore((state) => state.resetStore);
  const navigate = useNavigate();

  const handleLogout = () => {
    resetStore();
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? "text-brand-500" : "text-white/60 hover:text-white"
    }`;

  return (
    <nav className="flex items-center justify-between border-b border-surface-border bg-surface-card px-6 py-4">
      <span className="text-lg font-bold text-white">Super App</span>
      <div className="flex items-center gap-6">
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/movies" className={linkClass}>
          Movies
        </NavLink>
        <button
          onClick={handleLogout}
          className="text-sm font-medium text-red-500 hover:text-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;