import React, { useState } from "react";
import "../style/Navbar.css";

const gridIcons = ["candybox", "chocolate"];

function BurgerIcon({ type }) {
  const count = gridIcons.includes(type) ? 6 : 3;
  return (
    <div className={`burger-icon burger-${type}`}>
      {Array.from({ length: count }).map((_, i) => <span key={i}></span>)}
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "#home",         label: "Home",                    icon: "hotdog"      }, // 3 equal lines
    { href: "#about",        label: "About Me",                icon: "oreo"        }, // short-long-short
    { href: "#resume",       label: "Resume",                  icon: "cheeseburger"}, // right-aligned lines
    { href: "#education",    label: "Education",               icon: "fries"       }, // center-tapering
    { href: "#projects",     label: "Projects",                icon: "stairs"      }, // stepping lines
    { href: "#achievements", label: "Achievements",            icon: "strawberry"  }, // top-heavy taper
    { href: "#competitions", label: "Competitions Joined",     icon: "kebab"       }, // 3 vertical dots
    { href: "#organization", label: "Organization Involvement",icon: "candybox"    }, // dot grid
    { href: "#certificates", label: "Certificates",            icon: "doner"   },
    { href: "#skills",       label: "Skills",                  icon: "cake"        }, // dot on top + lines
    { href: "#contact",      label: "Contact",                 icon: "chocolate"   }, // block grid
  ];

  return (
    <nav className="navbar">

      <h2 className="logo">Student Portfolio</h2>

      {/* Hamburger toggle */}
      <div className="hamburger" onClick={() => setOpen(true)}>
        <div className="bar1"></div>
        <div className="bar2"></div>
        <div className="bar3"></div>
      </div>

      {/* Overlay Menu */}
      <div className="overlay" style={{ height: open ? "100%" : "0%" }}>

        <a href="#!" className="closebtn" onClick={() => setOpen(false)}>&times;</a>

        <div className="overlay-content">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="nav-link"
            >
              <BurgerIcon type={link.icon} />
              <span className="nav-label">{link.label}</span>
            </a>
          ))}
        </div>

      </div>

    </nav>
  );
}

export default Navbar;