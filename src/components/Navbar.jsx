import { useState } from "react";
import "../styles/Navbar.css";

const NAV_LINKS = [
  { label: "About",      id: "about"     },
  { label: "Services",   id: "services"  },
  { label: "Packages",   id: "packages"  },
  { label: "Process",    id: "process"   },
  { label: "Coverage",   id: "geographic"},
  { label: "Contact",    id: "contact"   },
];

const Navbar = ({ scrolled, logoSrc, onScrollTo }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id) => {
    onScrollTo(id);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
        {/* Logo */}
        <button
          className="navbar__logo"
          onClick={() => handleNav("hero")}
          aria-label="Go to top"
        >
          <img src={logoSrc} alt="The Made Plan logo" className="navbar__logo-img" />
          <span className="navbar__logo-name">The Made Plan</span>
        </button>

        {/* Desktop links */}
        <ul className="navbar__links">
          {NAV_LINKS.map(({ label, id }) => (
            <li key={id}>
              <button className="navbar__link" onClick={() => handleNav(id)}>
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <button className="navbar__cta" onClick={() => handleNav("contact")}>
          Book Consultation
        </button>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`navbar__mobile-menu${menuOpen ? " open" : ""}`} role="navigation">
        {NAV_LINKS.map(({ label, id }) => (
          <button
            key={id}
            className="navbar__mobile-link"
            onClick={() => handleNav(id)}
          >
            {label}
          </button>
        ))}
        <button
          className="navbar__mobile-cta"
          onClick={() => handleNav("contact")}
        >
          Book a Free Consultation
        </button>
      </div>
    </>
  );
};

export default Navbar;
