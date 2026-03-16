import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navItem =
  "rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blush-50 hover:text-blush-800";
const navItemActive = "bg-blush-100 text-blush-900";

export default function Navbar() {
  const { isAuthed, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-hero-glow ring-1 ring-blush-200">
            <span className="text-sm font-semibold text-blush-900">WP</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-900">Wedding Planner</div>
            <div className="text-xs text-slate-500">Find vendors. Book effortlessly.</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/services" className={({ isActive }) => `${navItem} ${isActive ? navItemActive : ""}`}>
            Services
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `${navItem} ${isActive ? navItemActive : ""}`}>
            Contact
          </NavLink>
          {isAuthed ? (
            <NavLink
              to={user?.role === "vendor" ? "/vendor-dashboard" : "/dashboard"}
              className={({ isActive }) => `${navItem} ${isActive ? navItemActive : ""}`}
            >
              Dashboard
            </NavLink>
          ) : null}
        </nav>

        <div className="flex items-center gap-2">
          {isAuthed ? (
            <>
              <span className="hidden text-xs text-slate-600 sm:inline">
                Signed in as <span className="font-semibold">{user?.name}</span>
              </span>
              <button
                className="btn-soft"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn-soft" to="/login">
                Login
              </Link>
              <Link className="btn-primary" to="/signup">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

