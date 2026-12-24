import React, { useEffect } from 'react';
import { X, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { useLanguage } from '../context/LanguageContext';

export default function GalleryLightbox({ item, onClose }) {
  const { language, t } = useLanguage();

  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isActual = item.sourceType === 'actual';
  const waMsg = `${t.whatsappMessages.gallery}${item.title[language]}`;
  const waUrl = buildWhatsAppUrl(BUSINESS_INFO.phones[0].international, waMsg);

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-dialog">
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label={t.gallery.closePreview}
        >
          <X size={20} />
        </button>

        <div className="lightbox-img-wrap">
          <img src={item.src} alt={item.alt[language]} />
          <span className={`img-badge ${isActual ? 'actual' : 'sample'}`}>
            {isActual ? t.common.actualPhoto : t.common.sampleDesign}
          </span>
        </div>

        <div className="lightbox-info">
          <div className="lightbox-meta">
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-orange)' }}>
              {t.gallery.categories[item.category]}
            </span>
            <h2 id="lightbox-title" className="lightbox-title">
              {item.title[language]}
            </h2>
            <p className="lightbox-desc">{item.caption[language]}</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>{t.gallery.enquireThisDesign}</span>
            </a>
            <a href={BUSINESS_INFO.phones[0].telHref} className="btn btn-outline">
              <Phone size={16} aria-hidden="true" />
              <span>{BUSINESS_INFO.phones[0].display}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
