import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="panel">
      <h1>TaskFlow</h1>
      <p>
        React UI for the LO7 Task Manager API — components, hooks, and auth
        state for LO8.
      </p>
      <span className="badge">PR2 · auth pages + context</span>
      <p className="form-hint" style={{ marginTop: "1rem" }}>
        {isAuthenticated ? (
          <>
            You are signed in. Go to <Link to="/tasks">Tasks</Link>.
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
