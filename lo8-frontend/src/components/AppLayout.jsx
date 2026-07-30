import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/layout.css";
import "../styles/forms.css";

export default function AppLayout() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink to="/" className="brand">
          TaskFlow
        </NavLink>
        <nav className="nav-links" aria-label="Main">
          {isAuthenticated ? (
            <>
              <span className="user-chip">Hi, {user?.name}</span>
              <NavLink to="/tasks">Tasks</NavLink>
              <button className="btn btn-ghost" type="button" onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        LO8 React frontend · connects to LO7 Task Manager API
      </footer>
    </div>
  );
}
