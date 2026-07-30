import { NavLink, Outlet } from "react-router-dom";
import "../styles/layout.css";

export default function AppLayout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink to="/" className="brand">
          TaskFlow
        </NavLink>
        <nav className="nav-links" aria-label="Main">
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/tasks">Tasks</NavLink>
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
