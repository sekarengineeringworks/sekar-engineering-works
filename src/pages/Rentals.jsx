import React from 'react';
import { CheckCircle2, Info, PhoneCall } from 'lucide-react';
import { RENTAL_IMAGES } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import PageBanner from '../components/PageBanner';
import ContactActions from '../components/ContactActions';
import CtaBand from '../components/CtaBand';

export default function Rentals() {
  const { t } = useLanguage();

  return (
    <>
      <PageBanner
        title={t.rentals.bannerTitle}
        subtitle={t.rentals.bannerSubtitle}
        breadcrumbLabel={t.nav.rentals}
      />

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <Info size={18} aria-hidden="true" />
            <div>{t.rentals.availabilityNotice}</div>
          </div>

          <div className="grid-3">
            {t.rentals.machines.map((machine) => {
              const isActual = machine.id === 'cutting-machine';
              return (
                <article
                  key={machine.id}
                  className="card"
                  style={{ display: 'flex', flexDirection: 'column' }}
                >
                  <div className="card-media">
                    <img src={RENTAL_IMAGES[machine.id]} alt={machine.name} loading="lazy" />
                    <span className={`img-badge ${isActual ? 'actual' : 'sample'}`}>
                      {machine.badge}
                    </span>
                  </div>

                  <div className="card-body" style={{ flex: 1 }}>
                    <h2 className="card-title">{machine.name}</h2>
                    <p className="card-text">{machine.description}</p>

                    <ul className="check-list" style={{ marginTop: '0.75rem' }}>
                      {machine.specs.map((spec) => (
                        <li key={spec}>
                          <CheckCircle2 size={16} aria-hidden="true" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="card-footer-actions">
                      <ContactActions
                        whatsappMessage={`${t.whatsappMessages.rental}${machine.name}`}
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
          <div className="card" style={{ padding: '2rem', maxWidth: '820px', marginInline: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div className="value-card-icon" style={{ marginBottom: 0 }}>
                <PhoneCall size={22} aria-hidden="true" />
              </div>
              <h2 className="card-title" style={{ fontSize: '1.6rem' }}>
                {t.rentals.howToRentTitle}
              </h2>
            </div>

            <ol
              style={{
                margin: 0,
                paddingLeft: '1.35rem',
                display: 'grid',
                gap: '0.75rem',
                color: 'var(--text-secondary)',
              }}
            >
              {t.rentals.howToRentSteps.map((step) => (
                <li key={step} style={{ fontSize: '0.98rem' }}>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
