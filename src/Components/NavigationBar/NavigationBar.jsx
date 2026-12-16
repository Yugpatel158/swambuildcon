import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiChevronDown, FiMenu, FiX, FiPhoneCall } from "react-icons/fi";
import BrandLogo from "../Common/BrandLogo/BrandLogo";
import { useLightSurface } from "../../hooks/useLightSurface";

// Dynamic navigation links - reusable across components (navbar, footer, etc.)
export const navigationLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About Us", path: "/about" },
  {
    id: 3,
    name: "Projects",
    path: "/projects",
    hasDropdown: true,
    dropdownItems: [
      { name: "All Projects", path: "/projects" },
      { name: "Ongoing Projects", path: "/ongoing" },
      { name: "Completed Projects", path: "/completed" },
    ],
  },
  { id: 4, name: "Channel Partner", path: "/partner" },
  {
    id: 5,
    name: "Views & Media",
    path: "/gallery",
    hasDropdown: true,
    dropdownItems: [
      { name: "Gallery", path: "/gallery" },
      { name: "News & Updates", path: "/news" },
    ],
  },
  { id: 6, name: "Contact Us", path: "/contact" },
];

const NavigationBar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const onLightSection = useLightSurface(36);

  const location = useLocation();

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileDropdownOpen(null);
    setActiveDropdown(null);
  }, [location.pathname]);

  const isLightNav = onLightSection && !mobileMenuOpen;

  const toggleMobileDropdown = (id) => {
    setMobileDropdownOpen((prev) => (prev === id ? null : id));
  };

  const isLinkActive = (link) => {
    if (link.path === "/" && location.pathname === "/") return true;
    if (link.path !== "/" && location.pathname.startsWith(link.path)) return true;
    if (link.dropdownItems?.some((item) => location.pathname === item.path)) return true;
    return false;
  };

  return (
    <header
      className={`luxury-nav ${
        isLightNav ? "luxury-nav-light" : scrolled ? "luxury-nav-solid" : ""
      } fixed top-0 left-0 right-0 z-50 py-3.5 sm:py-4 transition-[background-color,box-shadow] duration-200 ${
        isLightNav || scrolled
          ? ""
          : "bg-gradient-to-b from-navy-950/60 via-navy-950/20 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center group relative z-10 focus:outline-none"
            aria-label="SWAM Buildcon Home"
          >
            <BrandLogo
              variant={isLightNav ? "light" : "dark"}
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navigationLinks.map((link) => {
              const active = isLinkActive(link);

              return (
                <div
                  key={link.id}
                  className="relative group"
                  onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.id)}
                  onMouseLeave={() => link.hasDropdown && setActiveDropdown(null)}
                  onFocus={() => link.hasDropdown && setActiveDropdown(link.id)}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setActiveDropdown(null); }}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                      isLightNav
                        ? active
                          ? "text-navy-950 font-semibold"
                          : "text-navy-900/80 hover:text-navy-950"
                        : active
                          ? "text-white font-semibold"
                          : "text-slate-300 hover:text-white hover:bg-navy-850/60"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.hasDropdown && (
                      <FiChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          activeDropdown === link.id
                            ? isLightNav
                              ? "rotate-180 text-navy-950"
                              : "rotate-180 text-white"
                            : isLightNav
                              ? "text-navy-900/65"
                              : "text-slate-400"
                        }`}
                      />
                    )}
                  </Link>

                  {/* Active Indicator Underline */}
                  {active && (
                    <span
                      className={`absolute bottom-0 left-2.5 right-2.5 xl:left-3 xl:right-3 h-0.5 rounded-full ${
                        isLightNav
                          ? "bg-gradient-to-r from-navy-950 via-navy-800 to-gold-500"
                          : "bg-gradient-to-r from-gold-500 via-gold-200 to-gold-400"
                      }`}
                    />
                  )}

                  {/* Dropdown Menu */}
                  {link.hasDropdown && (
                    <div
                      className={`absolute top-full left-0 pt-2 w-56 transition-all duration-200 ${
                        activeDropdown === link.id
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2 pointer-events-none"
                      }`}
                    >
                      <div className="bg-navy-900/95 backdrop-blur-xl border border-navy-700/80 rounded-xl shadow-2xl py-2 overflow-hidden">
                        {link.dropdownItems.map((subItem) => {
                          const subActive = location.pathname === subItem.path;
                          return (
                            <Link
                              key={subItem.path}
                              to={subItem.path}
                              className={`block px-4 py-2.5 text-sm transition-all duration-150 ${
                                subActive
                                  ? "text-gold-400 bg-navy-800/80 font-medium border-l-2 border-gold-400 pl-3.5"
                                  : "text-slate-300 hover:text-white hover:bg-navy-800/50 hover:pl-5"
                              }`}
                            >
                              {subItem.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action: Enquire CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className={`hidden sm:inline-flex ${
                isLightNav ? "swam-btn-dark" : "swam-btn-primary"
              } px-5 py-2.5 text-[11px] rounded-full`}
            >
              <FiPhoneCall className="w-3.5 h-3.5 text-current" />
              <span>Get In Touch</span>
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2.5 rounded-xl transition-colors focus:outline-none border ${
                isLightNav
                  ? "text-navy-950 hover:text-navy-900 bg-white/60 hover:bg-white/90 border-navy-950/15 hover:border-navy-950/35"
                  : "text-slate-200 hover:text-gold-300 bg-navy-900/70 hover:bg-navy-850 border-navy-700/80 hover:border-gold-500/40"
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-y-auto ${
          mobileMenuOpen
            ? "max-h-[calc(100svh-4.25rem)] opacity-100 border-b border-navy-800/90 bg-navy-950/98 backdrop-blur-2xl"
            : "max-h-0 opacity-0 pointer-events-none invisible"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 pt-3 pb-6 space-y-1">
          {navigationLinks.map((link) => {
            const active = isLinkActive(link);
            const isDropdownOpen = mobileDropdownOpen === link.id;

            return (
              <div key={link.id} className="border-b border-navy-850/60 last:border-none">
                <div className="flex items-center justify-between">
                  <Link
                    to={link.path}
                    onClick={() => !link.hasDropdown && setMobileMenuOpen(false)}
                    className={`block py-3 text-base font-medium tracking-wide transition-colors ${
                      active ? "text-gold-400 font-semibold" : "text-slate-200 hover:text-gold-300"
                    }`}
                  >
                    {link.name}
                  </Link>
                  {link.hasDropdown && (
                    <button
                      type="button"
                      onClick={() => toggleMobileDropdown(link.id)}
                      className="p-2 text-slate-400 hover:text-gold-400"
                      aria-label={`Toggle ${link.name} submenu`}
                      aria-expanded={isDropdownOpen}
                    >
                      <FiChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180 text-gold-400" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* Mobile Submenu Accordion */}
                {link.hasDropdown && isDropdownOpen && (
                  <div className="pb-3 pl-4 space-y-1 bg-navy-900/60 rounded-lg my-1 py-2">
                    {link.dropdownItems.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block py-2 px-3 text-sm rounded-md transition-colors ${
                          location.pathname === subItem.path
                            ? "text-gold-400 bg-navy-800/90 font-medium"
                            : "text-slate-300 hover:text-white hover:bg-navy-800/40"
                        }`}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Mobile CTA */}
          <div className="pt-4 mt-2">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="swam-btn-primary w-full py-3.5 px-6 text-xs rounded-full"
            >
              <FiPhoneCall className="w-4 h-4 text-navy-950" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavigationBar;
