import React from 'react';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { useLanguage } from '../context/LanguageContext';

export default function ContactActions({
  whatsappMessage,
  showEmail = false,
  size = 'sm',
  phoneIndex = 0,
}) {
  const { t } = useLanguage();
  const phone = BUSINESS_INFO.phones[phoneIndex] || BUSINESS_INFO.phones[0];
  const message = whatsappMessage || t.whatsappMessages.general;
  const waHref = buildWhatsAppUrl(phone.international, message);
  const sizeClass = size === 'lg' ? 'btn-lg' : size === 'sm' ? 'btn-sm' : '';

  return (
    <>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-whatsapp ${sizeClass}`}
      >
        <MessageCircle size={size === 'lg' ? 19 : 16} aria-hidden="true" />
        <span>{t.common.enquireNow}</span>
      </a>
      <a href={phone.telHref} className={`btn btn-outline ${sizeClass}`}>
        <Phone size={size === 'lg' ? 18 : 15} aria-hidden="true" />
        <span>{t.common.callToEnquire}</span>
      </a>
      {showEmail && (
        <a href={BUSINESS_INFO.emailHref} className={`btn btn-outline ${sizeClass}`}>
          <Mail size={size === 'lg' ? 18 : 15} aria-hidden="true" />
          <span>{t.common.emailUs}</span>
        </a>
      )}
    </>
  );
}
