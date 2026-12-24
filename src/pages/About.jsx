import React, { useState } from 'react';
import { Hammer, Clock, ThumbsUp, ShieldCheck, Info } from 'lucide-react';
import { ACTUAL_WORKSHOP_PHOTOS, assetUrl } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import PageBanner from '../components/PageBanner';
import GalleryCard from '../components/GalleryCard';
import GalleryLightbox from '../components/GalleryLightbox';
import CtaBand from '../components/CtaBand';

const VALUE_ICONS = [Hammer, Clock, ThumbsUp, ShieldCheck];

export default function About() {
  const { t } = useLanguage();
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <PageBanner
        title={t.about.bannerTitle}
        subtitle={t.about.bannerSubtitle}
        breadcrumbLabel={t.nav.about}
      />

      <section className="section">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">{t.about.storyEyebrow}</span>
            <h2 className="section-title">{t.about.storyTitle}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              {t.about.storyP1}
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              {t.about.storyP2}
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              {t.about.storyP3}
            </p>

            <div className="notice-banner" style={{ marginBottom: 0 }}>
              <Info size={18} aria-hidden="true" />
              <div>{t.common.nlcNotice}</div>
            </div>
          </div>

          <div className="split-media" style={{ aspectRatio: '4 / 3' }}>
            <img
              src={assetUrl('images/workshop/owner-drilling.jpg')}
              alt={t.brand.name}
            />
            <span className="img-badge actual">{t.common.actualPhoto}</span>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">{t.about.valuesEyebrow}</span>
            <h2 className="section-title">{t.about.valuesTitle}</h2>
          </div>

          <div className="grid-4">
            {t.about.values.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <div className="value-card" key={val.title}>
                  <div className="value-card-icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3>{val.title}</h3>
                  <p>{val.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{t.about.workshopEyebrow}</span>
            <h2 className="section-title">{t.about.workshopTitle}</h2>
            <p className="section-subtitle">{t.about.workshopSubtitle}</p>
          </div>

          <div className="grid-3">
            {ACTUAL_WORKSHOP_PHOTOS.map((item) => (
              <GalleryCard key={item.id} item={item} onSelect={setSelectedItem} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <GalleryLightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
