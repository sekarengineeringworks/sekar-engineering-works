import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Phone,
  MapPin,
  Menu,
  X,
  Sun,
  Moon,
  Languages,
  MessageCircle,
  ChevronRight,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { assetUrl } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { to: '/', key: 'home', end: true },
  { to: '/about', key: 'about' },
  { to: '/services', key: 'services' },
  { to: '/gallery', key: 'gallery' },
  { to: '/industrial-experience', key: 'industrial' },
  { to: '/rentals', key: 'rentals' },
  { to: '/contact', key: 'contact' },
];

export default function Navbar() {
  const { toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const primaryPhone = BUSINESS_INFO.phones[0];
  const secondaryPhone = BUSINESS_INFO.phones[1];
  const waHref = buildWhatsAppUrl(primaryPhone.international, t.whatsappMessages.general);

  return (
    <header className="site-header">
      {/* Top utility bar with location, numbers, language & theme toggles */}
      <div className="header-topbar">
        <div className="container header-topbar-inner">
          <div className="topbar-info">
            <span className="topbar-item topbar-location">
              <MapPin size={13} aria-hidden="true" />
              <span>{t.brand.location}</span>
            </span>
            <a href={primaryPhone.telHref} className="topbar-item">
              <Phone size={13} aria-hidden="true" />
              <span>{primaryPhone.display}</span>
            </a>
            <a href={secondaryPhone.telHref} className="topbar-item topbar-location">
              <span>{secondaryPhone.display}</span>
            </a>
          </div>

          <div className="topbar-controls">
            <button
              type="button"
              className="control-btn"
              onClick={toggleLanguage}
              aria-label={t.nav.switchLang}
            >
              <Languages size={14} aria-hidden="true" />
              <span>{t.nav.languageLabel}</span>
            </button>
            <button
              type="button"
              className="control-btn"
              onClick={toggleTheme}
              aria-label={t.nav.switchTheme}
              title={t.nav.switchTheme}
            >
              {theme === 'light' ? (
                <>
                  <Moon size={14} aria-hidden="true" />
                  <span>{t.nav.darkMode}</span>
                </>
              ) : (
                <>
                  <Sun size={14} aria-hidden="true" />
                  <span>{t.nav.lightMode}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="container header-main">
        <Link to="/" className="brand-link" aria-label={t.brand.name}>
          <img
            src={assetUrl('logo/favicon.svg')}
            alt=""
            className="brand-mark"
            width="44"
            height="44"
          />
          <span className="brand-text">
            <span className="brand-name">{t.brand.name}</span>
            <span className="brand-sub">{t.brand.tagline}</span>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {t.nav[item.key]}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>{t.nav.whatsappCta}</span>
          </a>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="container">
          <nav className="mobile-nav-list" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              >
                <span>{t.nav[item.key]}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </NavLink>
            ))}
          </nav>

          <div className="mobile-cta-row">
            <a href={primaryPhone.telHref} className="btn btn-primary btn-sm">
              <Phone size={15} aria-hidden="true" />
              <span>{t.nav.callNow}</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>{t.nav.whatsappCta}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
