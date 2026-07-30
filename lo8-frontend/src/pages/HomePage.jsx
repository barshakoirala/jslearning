import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/forms.css";

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="panel">
      <h1>TaskFlow</h1>
      <p>
        Full-stack Task Manager UI — React components, hooks, and live API
        integration for LO8.
      </p>
      <span className="badge">LO8 · React frontend</span>
      <p className="form-hint" style={{ marginTop: "1rem" }}>
        {isAuthenticated ? (
          <>
            You are signed in. Open <Link to="/tasks">Tasks</Link> to manage
            your list.
          </>
        ) : (
          <>
            <Link to="/login">Sign in</Link> or{" "}
            <Link to="/register">create an account</Link> to continue.
          </>
        )}
      </p>
    </section>
  );
}
