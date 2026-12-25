import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { navigationLinks } from "../../NavigationBar/NavigationBar";
import BrandLogo from "../../Common/BrandLogo/BrandLogo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 border-t border-navy-850 relative overflow-hidden">
      {/* Zero-blur ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(168,191,214,0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-14 sm:pb-9 lg:pt-16 lg:pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 pb-10 sm:pb-12 border-b border-navy-850">
          {/* Brand Column */}
          <div className="md:col-span-2 lg:col-span-5" data-aos="fade-up">
            <Link
              to="/"
              className="inline-flex items-center mb-5 focus:outline-none"
              aria-label="SWAM Buildcon Home"
            >
              <BrandLogo
                variant="dark"
                className="h-12 w-auto object-contain object-left"
              />
            </Link>
            <p
              className="text-slate-200 text-2xl sm:text-[1.7rem] leading-snug mb-7 max-w-md"
              style={{ fontFamily: "var(--swam-serif)", textWrap: "balance" }}
            >
              Creating iconic living spaces that blend architectural elegance,
              structural integrity and <em className="text-gold-300">modern luxury</em> for generations to come.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3.5">
              <a
                href="https://www.instagram.com/swam.buildcon/"
                target="_blank"
                rel="noreferrer"
                className="swam-icon-btn w-10 h-10"
                aria-label="Follow SWAM Buildcon on Instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61590444792395"
                target="_blank"
                rel="noreferrer"
                className="swam-icon-btn w-10 h-10"
                aria-label="Follow SWAM Buildcon on Facebook"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3" data-aos="fade-up" data-aos-delay="120">
            <h4 className="swam-label mb-6">
              Quick Navigation
            </h4>
            <ul className="flex flex-col gap-2.5 text-[14.5px] tracking-[0.02em]">
              {navigationLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.path}
                    className="text-slate-200 hover:text-gold-300 transition-colors duration-150 inline-block whitespace-nowrap"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Contact Info Column */}
          <div className="lg:col-span-4" data-aos="fade-up" data-aos-delay="240">
            <h4 className="swam-label mb-6">
              Corporate Office
            </h4>
            <p className="text-slate-300 font-light text-sm leading-relaxed mb-3.5 max-w-sm">
              Survey No. 61, Signet, Opp. Khodiyar Temple, Kaligam Road, New Ranip, Ahmedabad - 382470
            </p>
            <p className="text-sm">
              <span className="text-slate-400">Email: </span>
              <a
                href="mailto:info@swambuildcon.com"
                className="text-gold-300 hover:underline"
              >
                info@swambuildcon.com
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Section: Copyright & Developer Credit */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] tracking-[0.02em] text-slate-400 text-center sm:text-left">
          <div>
            © {currentYear} <span className="text-slate-200 font-medium">SWAM Buildcon</span>. All rights reserved.
          </div>

          <div className="flex items-center gap-2">
            <span className="uppercase tracking-[0.22em] text-[10.5px]">Designed &amp; developed by</span>
            <a
              href="https://www.blisssolution.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-opacity"
            >
              <img
                src="/BlissWhiteLogo.png"
                alt="Bliss Solution"
                className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
