import React from 'react';
import { ShieldCheck, Cog, Wrench, Layers, Info } from 'lucide-react';
import { assetUrl } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import PageBanner from '../components/PageBanner';
import CtaBand from '../components/CtaBand';

const CAPABILITY_ICONS = [Cog, Layers, Wrench, ShieldCheck];

export default function IndustrialExperience() {
  const { t } = useLanguage();

  return (
    <>
      <PageBanner
        title={t.industrial.bannerTitle}
        subtitle={t.industrial.bannerSubtitle}
        breadcrumbLabel={t.nav.industrial}
      />

      <section className="section">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">{t.industrial.highlightEyebrow}</span>
            <h2 className="section-title">{t.industrial.highlightTitle}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              {t.industrial.highlightP1}
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              {t.industrial.highlightP2}
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              {t.industrial.highlightP3}
            </p>

            <div className="notice-banner" style={{ marginBottom: 0 }}>
              <Info size={18} aria-hidden="true" />
              <div>
                <strong>{t.industrial.noteTitle}:</strong> {t.industrial.noteText}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="split-media" style={{ aspectRatio: '4 / 3' }}>
              <img
                src={assetUrl('images/industrial/heavy-structural-fabrication.svg')}
                alt={t.industrial.highlightTitle}
              />
              <span className="img-badge sample">{t.common.illustrativeBlueprint}</span>
            </div>
            <div className="split-media" style={{ aspectRatio: '16 / 9' }}>
              <img
                src={assetUrl('images/workshop/workshop-interior.jpg')}
                alt={t.brand.name}
              />
              <span className="img-badge actual">{t.common.actualPhoto}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">{t.industrial.capabilitiesEyebrow}</span>
            <h2 className="section-title">{t.industrial.capabilitiesTitle}</h2>
          </div>

          <div className="grid-2">
            {t.industrial.capabilities.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <div className="value-card" key={cap.title}>
                  <div className="value-card-icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3>{cap.title}</h3>
                  <p>{cap.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
