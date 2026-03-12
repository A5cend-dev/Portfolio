"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[1000] backdrop-blur-[10px] border-b border-[rgba(0,212,255,0.1)] transition-all duration-300 ${
        scrolled
          ? "bg-black/95 shadow-[0_4px_30px_rgba(0,212,255,0.1)]"
          : "bg-black/80"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-8 py-5 flex justify-between items-center">
        {/* Logo */}
        <div className="font-orbitron text-2xl font-bold flex items-center gap-1">
          <span className="text-[#00d4ff] drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]">&lt;</span>
          <span className="text-white">A5cend.Dev</span>
          <span className="text-[#00d4ff] drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]">/&gt;</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex list-none gap-10">
          {["home", "about", "projects", "skills", "services", "contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                className="nav-link capitalize"
                onClick={closeMenu}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className={`hamburger md:hidden flex flex-col gap-[5px] cursor-pointer z-[1001] bg-transparent border-none p-0 ${
            menuOpen ? "active" : ""
          }`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`nav-menu-mobile ${menuOpen ? "active" : ""}`}>
        {["home", "about", "projects", "skills", "services", "contact"].map((item) => (
          <a
            key={item}
            href={`#${item}`}
            className="nav-link text-xl"
            onClick={closeMenu}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </a>
        ))}
      </div>
    </nav>
  );
}
