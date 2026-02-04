"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, ChevronDown, Menu, X } from "lucide-react";

const EXPERTISE_ITEMS = [
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/representative-clients", label: "Representative Clients" },
];

const ATTORNEY_ITEMS = [
  { href: "/james-j-jenkins", label: "James J. Jenkins" },
  { href: "/j-russell-gibson-iii", label: "J. Russell Gibson, III" },
  { href: "/randolph-m-fowler", label: "Randolph M. Fowler" },
  { href: "/farley-a-poellnitz", label: "Farley A. Poellnitz" },
  { href: "/a-courtney-crowder", label: "A. Courtney Crowder" },
  { href: "/bruce-h-henderson", label: "Bruce H. Henderson" },
  { href: "/stephen-e-snow", label: "Stephen E. Snow" },
  { href: "/betsy-ann-shields", label: "Betsy Ann Shields" },
  { href: "/krista-b-roach", label: "Krista B. Roach" },
];

const ABOUT_ITEMS = [
  { href: "/about-the-firm", label: "About the Firm" },
  { href: "/disclaimer", label: "Disclaimer" },
];

const CAREERS_ITEMS = [{ href: "/join-our-team", label: "Join Our Team" }];

const NEWS_ITEMS = [
  { href: "/news", label: "News" },
  { href: "/articles", label: "Articles" },
  { href: "/resources", label: "Resources" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const [attorneysOpen, setAttorneysOpen] = useState(false);

  const navLinks = (
    <>
      <Link
        href="/"
        className="text-slate-100 hover:text-gold transition-colors duration-200"
      >
        HOME
      </Link>

      <div className="relative group">
        <button
          className="flex items-center gap-1 text-slate-100 hover:text-gold transition-colors duration-200"
          onClick={() => setAboutOpen(!aboutOpen)}
          aria-expanded={aboutOpen}
          aria-haspopup="true"
        >
          ABOUT
          <ChevronDown className="w-4 h-4" />
        </button>
        <div
          className={`absolute top-full left-0 mt-1 py-2 min-w-[200px] bg-navy border border-slate-700/50 rounded-lg shadow-xl z-50 ${
            aboutOpen ? "block" : "hidden"
          } group-hover:block`}
          onMouseLeave={() => setAboutOpen(false)}
        >
          {ABOUT_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-700/50 hover:text-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="relative group">
        <button
          className="flex items-center gap-1 text-slate-100 hover:text-gold transition-colors duration-200"
          onClick={() => setExpertiseOpen(!expertiseOpen)}
          aria-expanded={expertiseOpen}
          aria-haspopup="true"
        >
          EXPERTISE
          <ChevronDown className="w-4 h-4" />
        </button>
        <div
          className={`absolute top-full left-0 mt-1 py-2 min-w-[220px] bg-navy border border-slate-700/50 rounded-lg shadow-xl z-50 ${
            expertiseOpen ? "block" : "hidden"
          } group-hover:block`}
          onMouseLeave={() => setExpertiseOpen(false)}
        >
          {EXPERTISE_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-700/50 hover:text-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="relative group">
        <button
          className="flex items-center gap-1 text-slate-100 hover:text-gold transition-colors duration-200"
          onClick={() => setAttorneysOpen(!attorneysOpen)}
          aria-expanded={attorneysOpen}
          aria-haspopup="true"
        >
          ATTORNEYS
          <ChevronDown className="w-4 h-4" />
        </button>
        <div
          className={`absolute top-full left-0 mt-1 py-2 min-w-[220px] max-h-[60vh] overflow-y-auto bg-navy border border-slate-700/50 rounded-lg shadow-xl z-50 ${
            attorneysOpen ? "block" : "hidden"
          } group-hover:block`}
          onMouseLeave={() => setAttorneysOpen(false)}
        >
          {ATTORNEY_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-700/50 hover:text-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <Link
        href="/title-services"
        className="text-slate-100 hover:text-gold transition-colors duration-200"
      >
        TITLE SERVICES
      </Link>

      <Link
        href="/join-our-team"
        className="text-slate-100 hover:text-gold transition-colors duration-200"
      >
        CAREERS
      </Link>

      <Link
        href="/contact"
        className="text-slate-100 hover:text-gold transition-colors duration-200"
      >
        CONTACT
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-navy border-b border-slate-700/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-serif text-lg md:text-xl font-semibold text-slate-100 group-hover:text-gold transition-colors">
              Phelps, Jenkins, Gibson & Fowler, L.L.P.
            </span>
          </Link>

          <a
            href="tel:2053455100"
            className="hidden md:flex items-center gap-2 text-gold hover:text-gold/90 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="text-sm font-medium">205.345.5100</span>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navLinks}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-100 hover:text-gold"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            mobileMenuOpen ? "max-h-[800px] pb-4" : "max-h-0"
          }`}
        >
          <nav className="flex flex-col gap-2 pt-2 border-t border-slate-700/50">
            <Link
              href="/"
              className="py-2 text-slate-200 hover:text-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              HOME
            </Link>
            <div className="py-2">
              <span className="text-slate-400 text-xs uppercase tracking-wider">About</span>
              {ABOUT_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 pl-4 text-slate-200 hover:text-gold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="py-2">
              <span className="text-slate-400 text-xs uppercase tracking-wider">Expertise</span>
              {EXPERTISE_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 pl-4 text-slate-200 hover:text-gold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="py-2">
              <span className="text-slate-400 text-xs uppercase tracking-wider">Attorneys</span>
              {ATTORNEY_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 pl-4 text-slate-200 hover:text-gold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href="/title-services"
              className="py-2 text-slate-200 hover:text-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              TITLE SERVICES
            </Link>
            <Link
              href="/join-our-team"
              className="py-2 text-slate-200 hover:text-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              CAREERS
            </Link>
            <Link
              href="/contact"
              className="py-2 text-slate-200 hover:text-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              CONTACT
            </Link>
            <a
              href="tel:2053455100"
              className="flex items-center gap-2 py-2 text-gold"
            >
              <Phone className="w-4 h-4" />
              205.345.5100
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
