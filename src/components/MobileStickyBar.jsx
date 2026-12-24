import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { useLanguage } from '../context/LanguageContext';

export default function MobileStickyBar() {
  const { t } = useLanguage();
  const primary = BUSINESS_INFO.phones[0];

  return (
    <div className="mobile-sticky-bar" role="region" aria-label="Quick contact actions">
      <a href={primary.telHref} className="btn btn-primary btn-sm">
        <Phone size={15} aria-hidden="true" />
        <span>{t.nav.callNow}</span>
      </a>
      <a
        href={buildWhatsAppUrl(primary.international, t.whatsappMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp btn-sm"
      >
        <MessageCircle size={15} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
