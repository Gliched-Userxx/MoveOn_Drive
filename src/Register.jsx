import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { readApiResponse } from "./api";
import { createLocalUser, findLocalUser } from "./localAuth";

function Register({ onRegister }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    setLoading(true);
    try {
      const payload = {
        fullName: form.get("fullName"), email: form.get("email"), phone: form.get("phone"),
        dateOfBirth: form.get("dateOfBirth"), address: form.get("address"),
        drivingLicense: form.get("drivingLicense"), governmentId: form.get("governmentId"), password: form.get("password")
      };

      // Try registering with backend first
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
        });
        await readApiResponse(res);
        const loginRes = await fetch("/api/auth/login", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identifier: payload.email, password: payload.password })
        });
        const loginData = await readApiResponse(loginRes);
        onRegister(loginData.user);
        navigate("/");
        return;
      } catch (err) {
        // Backend failed (502 etc.) — fall back to localStorage-based auth
        const existing = findLocalUser(payload.email, payload.password) || findLocalUser(payload.phone, payload.password);
        if (existing) {
          onRegister(existing);
          navigate("/");
          return;
        }

        const created = createLocalUser(payload);
        onRegister(created);
        navigate("/");
        return;
      }
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  };

  return (
    <main className="auth-page">
      <form className="full-screen-form register-form" onSubmit={handleSubmit}>
        <p className="eyebrow">Create account</p>
        <h2>Register</h2>
        <p className="form-subtitle">Create an account so your booking details stay saved.</p>

        <label className="form-label" htmlFor="register-name">Full Name</label>
        <input id="register-name" name="fullName" type="text" placeholder="Enter full name" className="form-control" />

        <label className="form-label" htmlFor="register-email">Email Address</label>
        <input id="register-email" name="email" type="email" placeholder="Enter email address" className="form-control" />

        <label className="form-label" htmlFor="register-phone">Phone Number</label>
        <div className="phone-field">
          <span className="phone-prefix">
            <span className="india-flag" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
            +91
          </span>
          <input id="register-phone" name="phone" type="tel" placeholder="99999 99999" className="form-control phone-input" />
        </div>

        <label className="form-label" htmlFor="register-dob">Date of Birth</label>
        <input id="register-dob" name="dateOfBirth" type="date" className="form-control" />

        <label className="form-label" htmlFor="register-address">Address</label>
        <textarea id="register-address" name="address" rows="3" placeholder="Enter address" className="form-control"></textarea>

        <label className="form-label" htmlFor="register-license">Driving License Number</label>
        <input id="register-license" name="drivingLicense" type="text" placeholder="Enter driving license number" className="form-control" />

        <label className="form-label" htmlFor="register-gov-id">Government ID</label>
        <input id="register-gov-id" name="governmentId" type="text" placeholder="Aadhaar, PAN, or other ID" className="form-control" />

        <label className="form-label" htmlFor="register-photo">Profile Photo</label>
        <input id="register-photo" name="profilePhoto" type="file" accept="image/*" className="form-control" />

        <label className="form-label" htmlFor="register-password">Password</label>
        <input id="register-password" name="password" type="password" placeholder="Enter password" className="form-control" />

        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        <button className="btn btn-primary app-btn w-100" disabled={loading}>{loading ? "Creating account..." : "Register"}</button>
        <p className="auth-switch-text">
          Already have an account? <Link to="/login" className="auth-switch-link">Login</Link>
        </p>
      </form>
    </main>
  );
}

export default Register;
