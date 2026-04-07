import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api/api";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [skill, setSkill] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !skill) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await registerUser({ name, email, password, skill });
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg-orb orb-1" />
      <div className="login-bg-orb orb-2" />
      <div className="login-card">
        <div className="login-logo">
          <span className="logo-icon">⚡</span>
          <h1 className="logo-title">SkillSwipe</h1>
          <p className="logo-sub">Join the community</p>
        </div>

        <form className="login-form" onSubmit={handleRegister}>
          <div className="input-group">
            <label className="input-label">Name</label>
            <input
              type="text"
              className="input-field"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Email</label>
            <input
              type="email"
              className="input-field"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Main Skill</label>
            <input
              type="text"
              className="input-field"
              placeholder="React, Python, Design..."
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
            />
          </div>

          {error && <div className="error-msg">{error}</div>}

          <button
            className="login-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? <span className="btn-spinner" /> : "Create Account →"}
          </button>
        </form>

        <p className="login-footer">
          Already have an account? <Link to="/" style={{ color: 'var(--accent)', fontWeight: 600 }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
