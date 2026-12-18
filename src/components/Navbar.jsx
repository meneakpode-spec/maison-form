
import { useState } from "react";
import {
  Menu,
  X,
  ShoppingBag,
  Search,
  ArrowUpRight,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "New Arrivals", path: "/new-arrivals" },
    { name: "Women", path: "/women" },
    { name: "Men", path: "/men" },
    { name: "Accessories", path: "/accessories" },
    { name: "Our Story", path: "/our-story" },
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="fashion-header">
      <div className="fashion-announcement">
        <p>THE NEW SEASON IS HERE — DISCOVER THE COLLECTION</p>
        <Link to="/new-arrivals">SHOP NOW <ArrowUpRight size={12} /></Link>
      </div>

      <div className="fashion-navbar">
        <div className="fashion-nav-container">

          <button
            className="fashion-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="fashion-logo" onClick={closeMenu}>
            MAISON FORM<span>.</span>
            <small>MODERN ESSENTIALS</small>
          </Link>

          <nav className={`fashion-nav-links ${menuOpen ? "open" : ""}`}>
            {links.map((link) => (
              <NavLink
                to={link.path}
                key={link.name}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="fashion-nav-actions">
            <Link to="/new-arrivals" aria-label="Explore collection">
              <Search size={19} />
            </Link>

            <Link to="/new-arrivals" aria-label="Shopping bag">
              <ShoppingBag size={19} />
              <span className="bag-count">0</span>
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Navbar;
