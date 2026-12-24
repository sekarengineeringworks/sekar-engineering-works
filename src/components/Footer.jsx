import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { assetUrl } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link" style={{ marginBottom: '1rem' }}>
              <img
                src={assetUrl('logo/sekar-logo-dark.svg')}
                alt={t.brand.name}
                style={{ height: '48px', width: 'auto' }}
              />
            </Link>
            <p style={{ margin: '0 0 1rem', fontSize: '0.92rem', lineHeight: 1.65 }}>
              {t.footer.description}
            </p>
            <span
              style={{
                display: 'inline-block',
                padding: '0.28rem 0.65rem',
                borderRadius: '4px',
                border: '1px solid rgba(244, 119, 33, 0.45)',
                color: '#ffb27a',
                fontSize: '0.78rem',
                fontWeight: 700,
              }}
            >
              {t.brand.experienceBadge}
            </span>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.quickLinks}</h3>
            <ul className="footer-links">
              <li><Link to="/">{t.nav.home}</Link></li>
              <li><Link to="/about">{t.nav.about}</Link></li>
              <li><Link to="/services">{t.nav.services}</Link></li>
              <li><Link to="/gallery">{t.nav.gallery}</Link></li>
              <li><Link to="/industrial-experience">{t.nav.industrial}</Link></li>
              <li><Link to="/rentals">{t.nav.rentals}</Link></li>
              <li><Link to="/contact">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.servicesHeading}</h3>
            <ul className="footer-links">
              {t.services.categories.map((cat) => (
                <li key={cat.id}>
                  <Link to="/services">{cat.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.contactHeading}</h3>
            <div className="footer-contact-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{t.brand.location}</span>
            </div>
            {BUSINESS_INFO.phones.map((phone) => (
              <div className="footer-contact-item" key={phone.raw}>
                <Phone size={16} aria-hidden="true" />
                <a href={phone.telHref} style={{ fontWeight: 600 }}>
                  {phone.display}
                </a>
              </div>
            ))}
            <div className="footer-contact-item">
              <Mail size={16} aria-hidden="true" />
              <a href={BUSINESS_INFO.emailHref} style={{ wordBreak: 'break-all' }}>
                {BUSINESS_INFO.email}
              </a>
            </div>
            <a
              href={buildWhatsAppUrl(
                BUSINESS_INFO.phones[0].international,
                t.whatsappMessages.general
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
              style={{ marginTop: '0.5rem' }}
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>{t.nav.whatsappCta}</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {t.footer.copyright}
          </span>
          <span>{t.footer.footerNote}</span>
        </div>
      </div>
    </footer>
  );
}
