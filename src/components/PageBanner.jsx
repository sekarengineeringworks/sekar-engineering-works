import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function PageBanner({ title, subtitle, breadcrumbLabel }) {
  const { t } = useLanguage();

  return (
    <section className="page-banner">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">{t.common.homeBreadcrumb}</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{breadcrumbLabel || title}</span>
        </nav>
        <h1 className="page-banner-title">{title}</h1>
        {subtitle && <p className="page-banner-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}
