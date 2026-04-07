import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">⚡</span>
        <span className="brand-name">SkillSwipe</span>
      </div>
      <div className="navbar-links">
        <Link to="/swipe" className="nav-link">Discover</Link>
        <Link to="/matches" className="nav-link">Matches</Link>
        <div className="nav-user">
          <span className="user-avatar">{user?.name?.charAt(0)?.toUpperCase() || "U"}</span>
        </div>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
