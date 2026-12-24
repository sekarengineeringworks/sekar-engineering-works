import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { useLanguage } from '../context/LanguageContext';

export default function CtaBand() {
  const { t } = useLanguage();
  const primary = BUSINESS_INFO.phones[0];

  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <div>
          <h2>{t.home.ctaTitle}</h2>
          <p>{t.home.ctaSubtitle}</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a href={primary.telHref} className="btn btn-primary btn-lg">
            <Phone size={18} aria-hidden="true" />
            <span>{primary.display}</span>
          </a>
          <a
            href={buildWhatsAppUrl(primary.international, t.whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-lg"
          >
            <MessageCircle size={19} aria-hidden="true" />
            <span>{t.nav.whatsappCta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
