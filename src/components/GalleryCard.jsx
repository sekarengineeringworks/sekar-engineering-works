import React from 'react';
import { ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function GalleryCard({ item, onSelect }) {
  const { language, t } = useLanguage();
  const isActual = item.sourceType === 'actual';

  const styleLabel =
    item.style === 'modern'
      ? t.common.modernStyle
      : item.style === 'traditional'
      ? t.common.traditionalStyle
      : t.common.industrialStyle;

  return (
    <article
      className="card gallery-card"
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${item.title[language]} — ${t.gallery.clickToPreview}`}
    >
      <div className="card-media">
        <img src={item.src} alt={item.alt[language]} loading="lazy" />
        <span className={`img-badge ${isActual ? 'actual' : 'sample'}`}>
          {isActual ? t.common.actualPhoto : t.common.sampleDesign}
        </span>
        <span className="gallery-zoom-hint" aria-hidden="true">
          <ZoomIn size={15} />
        </span>
      </div>
      <div className="card-body">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className={`style-tag ${item.style === 'traditional' ? 'traditional' : ''}`}>
            {styleLabel}
          </span>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            {t.gallery.categories[item.category]}
          </span>
        </div>
        <h3 className="card-title">{item.title[language]}</h3>
        <p className="card-text">{item.caption[language]}</p>
      </div>
    </article>
  );
}
