import React from 'react';
import { Check, Info, Users } from 'lucide-react';
import { SERVICE_IMAGES } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import PageBanner from '../components/PageBanner';
import ContactActions from '../components/ContactActions';
import CtaBand from '../components/CtaBand';

export default function Services() {
  const { t } = useLanguage();

  return (
    <>
      <PageBanner
        title={t.services.bannerTitle}
        subtitle={t.services.bannerSubtitle}
        breadcrumbLabel={t.nav.services}
      />

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <Info size={18} aria-hidden="true" />
            <div>{t.common.sampleNotice}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {t.services.categories.map((cat, idx) => {
              const isActual = cat.id === 'workshop';
              return (
                <article
                  key={cat.id}
                  id={cat.id}
                  className={`service-category-block ${idx % 2 === 1 ? 'reverse' : ''}`}
                >
                  <div className="service-cat-media">
                    <img src={SERVICE_IMAGES[cat.id]} alt={cat.title} loading="lazy" />
                    <span className={`img-badge ${isActual ? 'actual' : 'sample'}`}>
                      {isActual ? t.common.actualPhoto : t.common.illustrativeBlueprint}
                    </span>
                  </div>

                  <div className="service-cat-body">
                    <span className="service-cat-code">{cat.code}</span>
                    <h2 className="card-title" style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                      {cat.title}
                    </h2>
                    <p className="card-text" style={{ fontSize: '0.98rem' }}>
                      {cat.description}
                    </p>

                    <div className="service-cat-items">
                      {cat.items.map((subItem) => (
                        <span className="service-chip" key={subItem}>
                          <Check size={14} color="#f47721" aria-hidden="true" />
                          <span>{subItem}</span>
                        </span>
                      ))}
                    </div>

                    <div className="card-footer-actions">
                      <ContactActions
                        whatsappMessage={`${t.whatsappMessages.service}${cat.title}`}
                        size="sm"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">{t.services.targetUsersEyebrow}</span>
            <h2 className="section-title">{t.services.targetUsersTitle}</h2>
          </div>

          <div className="grid-3">
            {t.services.targetUsers.map((entry) => (
              <div className="value-card" key={entry.group}>
                <div className="value-card-icon">
                  <Users size={20} aria-hidden="true" />
                </div>
                <h3>{entry.group}</h3>
                <p>{entry.needs}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
