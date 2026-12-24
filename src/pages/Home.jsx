import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  Award,
  Wrench,
  Layers,
  ShieldCheck,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { assetUrl, FEATURED_HOME_GALLERY } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import ServiceCard from '../components/ServiceCard';
import GalleryCard from '../components/GalleryCard';
import GalleryLightbox from '../components/GalleryLightbox';
import CtaBand from '../components/CtaBand';

export default function Home() {
  const { t } = useLanguage();
  const [selectedItem, setSelectedItem] = useState(null);
  const primary = BUSINESS_INFO.phones[0];
  const secondary = BUSINESS_INFO.phones[1];

  return (
    <>
      {/* Clean, serene hero section with single focal column */}
      <section className="hero">
        <img
          src={assetUrl('images/workshop/workshop-exterior.jpg')}
          alt={t.brand.name}
          className="hero-bg"
        />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="hero-kicker">{t.brand.name}</span>
          <h1 className="hero-title">
            {t.home.headlinePart1}
            <br />
            <span>{t.home.headlinePart2}</span>
          </h1>
          <p className="hero-lead">{t.home.supporting}</p>

          <div className="hero-cta-group">
            <a
              href={buildWhatsAppUrl(primary.international, t.whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
            >
              <MessageCircle size={19} aria-hidden="true" />
              <span>{t.nav.whatsappCta}</span>
            </a>
            <Link to="/gallery" className="btn btn-outline-light btn-lg">
              <span>{t.common.viewGallery}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="hero-meta-row">
            <a href={primary.telHref} className="hero-meta-link">
              <Phone size={15} color="#f47721" aria-hidden="true" />
              <span>{primary.display}</span>
            </a>
            <a href={secondary.telHref} className="hero-meta-link">
              <Phone size={15} color="#f47721" aria-hidden="true" />
              <span>{secondary.display}</span>
            </a>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <MapPin size={15} color="#f47721" aria-hidden="true" />
              <span>{t.brand.location}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Clean key highlights bar */}
      <section className="stats-strip" aria-label="Workshop highlights">
        <div className="container stats-grid">
          <div className="stat-cell">
            <div className="stat-icon">
              <Award size={21} aria-hidden="true" />
            </div>
            <div>
              <div className="stat-value">{t.home.stripExperienceTitle}</div>
              <div className="stat-caption">{t.home.stripExperienceSub}</div>
            </div>
          </div>
          <div className="stat-cell">
            <div className="stat-icon">
              <ShieldCheck size={21} aria-hidden="true" />
            </div>
            <div>
              <div className="stat-value">{t.home.stripIndustrialTitle}</div>
              <div className="stat-caption">{t.home.stripIndustrialSub}</div>
            </div>
          </div>
          <div className="stat-cell">
            <div className="stat-icon">
              <Layers size={21} aria-hidden="true" />
            </div>
            <div>
              <div className="stat-value">{t.home.stripDesignsTitle}</div>
              <div className="stat-caption">{t.home.stripDesignsSub}</div>
            </div>
          </div>
          <div className="stat-cell">
            <div className="stat-icon">
              <Wrench size={21} aria-hidden="true" />
            </div>
            <div>
              <div className="stat-value">{t.home.stripRentalsTitle}</div>
              <div className="stat-caption">{t.home.stripRentalsSub}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
              marginBottom: '2.5rem',
            }}
          >
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="eyebrow">{t.home.servicesEyebrow}</span>
              <h2 className="section-title">{t.home.servicesTitle}</h2>
              <p className="section-subtitle">{t.home.servicesSubtitle}</p>
            </div>
            <Link to="/services" className="btn btn-outline">
              <span>{t.common.viewAll}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {t.services.categories.slice(0, 3).map((cat) => (
              <ServiceCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Design Catalogue (Clean, selectable references) */}
      <section className="section section-alt">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
              marginBottom: '2.25rem',
            }}
          >
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="eyebrow">{t.home.galleryEyebrow}</span>
              <h2 className="section-title">{t.home.galleryTitle}</h2>
              <p className="section-subtitle">{t.home.gallerySubtitle}</p>
            </div>
            <Link to="/gallery" className="btn btn-primary">
              <span>{t.common.viewGallery}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {FEATURED_HOME_GALLERY.map((item) => (
              <GalleryCard key={item.id} item={item} onSelect={setSelectedItem} />
            ))}
          </div>

          <p
            style={{
              margin: '1.75rem 0 0',
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              textAlign: 'center',
            }}
          >
            {t.common.sampleNotice}
          </p>
        </div>
      </section>

      {/* About & Industrial Experience Split */}
      <section className="section">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">{t.home.introEyebrow}</span>
            <h2 className="section-title">{t.home.introTitle}</h2>
            <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
              {t.home.introText}
            </p>
            <ul className="check-list">
              {t.home.introPoints.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p
              style={{
                fontSize: '0.84rem',
                color: 'var(--text-muted)',
                borderLeft: '2.5px solid var(--border-strong)',
                paddingLeft: '0.85rem',
                margin: '1.25rem 0 1.65rem',
              }}
            >
              {t.common.nlcNotice}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/about" className="btn btn-dark">
                <span>{t.nav.about}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/industrial-experience" className="btn btn-outline">
                <span>{t.nav.industrial}</span>
              </Link>
            </div>
          </div>

          <div className="split-media" style={{ aspectRatio: '4 / 3' }}>
            <img
              src={assetUrl('images/workshop/owner-welding.jpg')}
              alt={t.brand.name}
            />
            <span className="img-badge actual">{t.common.actualPhoto}</span>
          </div>
        </div>
      </section>

      <CtaBand />
      <GalleryLightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
