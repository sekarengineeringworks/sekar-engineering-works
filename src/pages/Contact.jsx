import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Info, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { assetUrl } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import PageBanner from '../components/PageBanner';

export default function Contact() {
  const { t } = useLanguage();
  const [selectedPhoneIdx, setSelectedPhoneIdx] = useState(0);
  const activePhone = BUSINESS_INFO.phones[selectedPhoneIdx];

  return (
    <>
      <PageBanner
        title={t.contact.bannerTitle}
        subtitle={t.contact.bannerSubtitle}
        breadcrumbLabel={t.nav.contact}
      />

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <Info size={18} aria-hidden="true" />
            <div>
              <strong>{t.contact.staticNoteTitle}:</strong> {t.contact.staticNoteText}
            </div>
          </div>

          <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
            {/* Phone & WhatsApp Card */}
            <div className="contact-card">
              <div className="contact-card-icon">
                <Phone size={22} aria-hidden="true" />
              </div>
              <h2 className="card-title">{t.contact.phoneLabel}</h2>
              <p className="card-text">{t.contact.phoneNote}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.5rem' }}>
                {BUSINESS_INFO.phones.map((phone) => (
                  <div
                    key={phone.raw}
                    style={{
                      padding: '0.85rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--bg-surface-alt)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="contact-value-big" style={{ marginBottom: '0.5rem' }}>
                      {phone.display}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      <a href={phone.telHref} className="btn btn-primary btn-sm">
                        <Phone size={14} aria-hidden="true" />
                        <span>{t.nav.callNow}</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(phone.international, t.whatsappMessages.general)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp btn-sm"
                      >
                        <MessageCircle size={14} aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Email Card */}
            <div className="contact-card">
              <div className="contact-card-icon">
                <Mail size={22} aria-hidden="true" />
              </div>
              <h2 className="card-title">{t.contact.emailLabel}</h2>
              <p className="card-text">{t.contact.emailNote}</p>
              <a
                href={BUSINESS_INFO.emailHref}
                className="contact-value-big"
                style={{ fontSize: '1.08rem', color: 'var(--color-orange)', marginTop: '0.4rem' }}
              >
                {BUSINESS_INFO.email}
              </a>
              <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                <a href={BUSINESS_INFO.emailHref} className="btn btn-dark btn-sm">
                  <Mail size={15} aria-hidden="true" />
                  <span>{t.common.emailUs}</span>
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="contact-card">
              <div className="contact-card-icon">
                <MapPin size={22} aria-hidden="true" />
              </div>
              <h2 className="card-title">{t.contact.locationLabel}</h2>
              <div className="contact-value-big" style={{ fontSize: '1.35rem' }}>
                {t.brand.name}
              </div>
              <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                {t.brand.location}
              </div>
              <p className="card-text" style={{ marginTop: '0.35rem' }}>
                {t.contact.locationNote}
              </p>
              <div className="card-media" style={{ borderRadius: '6px', marginTop: '0.75rem', aspectRatio: '16 / 9' }}>
                <img
                  src={assetUrl('images/workshop/workshop-exterior.jpg')}
                  alt={t.brand.name}
                />
                <span className="img-badge actual">{t.common.actualPhoto}</span>
              </div>
            </div>
          </div>

          {/* Quick WhatsApp Topic Selector */}
          <div className="card" style={{ padding: '2rem' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.25rem',
              }}
            >
              <div>
                <h2 className="card-title" style={{ fontSize: '1.65rem', marginBottom: '0.3rem' }}>
                  {t.contact.quickMessageTitle}
                </h2>
                <p className="card-text">{t.contact.quickMessageSubtitle}</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                  {t.contact.numberSelectorLabel}
                </span>
                {BUSINESS_INFO.phones.map((phone, idx) => (
                  <button
                    key={phone.raw}
                    type="button"
                    className={`filter-pill ${selectedPhoneIdx === idx ? 'active' : ''}`}
                    style={{ padding: '0.38rem 0.78rem', fontSize: '0.82rem' }}
                    onClick={() => setSelectedPhoneIdx(idx)}
                  >
                    {phone.display}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-3">
              {t.contact.quickTopics.map((topic) => (
                <a
                  key={topic.label}
                  href={buildWhatsAppUrl(activePhone.international, topic.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{
                    justifyContent: 'space-between',
                    padding: '0.9rem 1.1rem',
                    whiteSpace: 'normal',
                    textAlign: 'left',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MessageCircle size={17} color="#1fa855" aria-hidden="true" />
                    <span>{topic.label}</span>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
