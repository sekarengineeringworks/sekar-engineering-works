import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_IMAGES } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';

export default function ServiceCard({ category }) {
  const { t } = useLanguage();
  const isActual = category.id === 'workshop';
  const imgSrc = SERVICE_IMAGES[category.id];

  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="card-media">
        <img src={imgSrc} alt={category.title} loading="lazy" />
        <span className={`img-badge ${isActual ? 'actual' : 'sample'}`}>
          {isActual ? t.common.actualPhoto : t.common.sampleDesign}
        </span>
      </div>
      <div className="card-body" style={{ flex: 1 }}>
        <h3 className="card-title">{category.title}</h3>
        <p className="card-text">{category.description}</p>
        <div className="card-footer-actions">
          <Link to="/services" className="btn btn-outline btn-sm">
            <span>{t.common.learnMore}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
