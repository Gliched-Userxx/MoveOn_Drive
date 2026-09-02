import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { readApiResponse } from "./api";
import { findLocalUser } from "./localAuth";

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: form.get("identifier"), password: form.get("password") })
      });

      // If backend responds, use it
      const data = await readApiResponse(res);
      onLogin(data.user);
      navigate("/");
    } catch (err) {
      // Fallback: try localStorage-based auth when backend is down (502, network errors)
      try {
        const localUser = findLocalUser(form.get("identifier"), form.get("password"));
        if (localUser) {
          onLogin(localUser);
          navigate("/");
          return;
        }
        setError(err.message);
      } catch (e) {
        setError(err.message);
      }
    } finally { setLoading(false); }
  };

  return (
    <main className="auth-page">
      <form className="full-screen-form" onSubmit={handleSubmit}>
        <p className="eyebrow">Welcome back</p>
        <h2>Login</h2>
        <p className="form-subtitle">Sign in and finish your car booking.</p>

        <label className="form-label" htmlFor="login-identifier">Email / Username / Phone Number</label>
        <input id="login-identifier" name="identifier" type="text" placeholder="Enter email, username, or phone" className="form-control" />

        <label className="form-label" htmlFor="login-password">Password</label>
        <input id="login-password" name="password" type="password" placeholder="Enter Password" className="form-control" />

        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        <button className="btn btn-primary app-btn w-100" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
        <p className="auth-switch-text">
          Don't have an account? <Link to="/register" className="auth-switch-link">Register</Link>
        </p>
      </form>
    </main>
  );
}

export default Login;
