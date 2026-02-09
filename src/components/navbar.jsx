import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar({ isLoggedIn }) {
  return (
    <nav className="navbar">

      <div className="nav-left">
        <span>❤️ Silicon Matrimony</span>
      </div>

      <div className="nav-center">
        <Link to="/">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/stories">Stories</Link>
        <Link to="/membership">Membership</Link>

        {/* ⭐ Show Dashboard only after login */}
        {isLoggedIn && <Link to="/dashboard">Dashboard</Link>}
      </div>

      <div className="nav-right">
        {!isLoggedIn && (
          <>
            <Link to="/login" className="btn-outline">Login</Link>
            <Link to="/register" className="btn-fill">Register Free</Link>
          </>
        )}
      </div>

    </nav>
  );
}

export default Navbar;







