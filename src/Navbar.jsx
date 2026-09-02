import { Link } from "react-router-dom";

function Navbar({ isLoggedIn, onLogout }) {
  return (
    <nav className="app-navbar">
      <div className="container nav-shell">
        <Link className="brand" to="/">
          <img className="brand-mark" src="/logo.png" alt="MoveOn Drive Logo" />
          <span>MoveOn Drive</span>
        </Link>

        <div className="nav-links">
          <Link className="nav-link" to="/">
            Home
          </Link>

          {!isLoggedIn ? (
            <>
              <Link className="nav-link nav-cta" to="/login">
                Login
              </Link>
              <Link className="nav-link nav-cta" to="/register">
                Register
              </Link>
            </>
          ) : (
            <button
              type="button"
              className="nav-link nav-cta"
              onClick={onLogout}
              style={{ border: "none", background: "var(--primary)", cursor: "pointer", color: "#fff" }}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
