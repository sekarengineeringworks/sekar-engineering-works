import React, { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import PageBanner from '../components/PageBanner';
import GalleryCard from '../components/GalleryCard';
import GalleryLightbox from '../components/GalleryLightbox';
import CtaBand from '../components/CtaBand';

export default function Gallery() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeStyle, setActiveStyle] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchStyle = activeStyle === 'all' || item.style === activeStyle;
      return matchCat && matchStyle;
    });
  }, [activeCategory, activeStyle]);

  return (
    <>
      <PageBanner
        title={t.gallery.bannerTitle}
        subtitle={t.gallery.bannerSubtitle}
        breadcrumbLabel={t.nav.gallery}
      />

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <Info size={19} aria-hidden="true" />
            <div>
              <strong>{t.common.disclaimerTitle}:</strong> {t.common.sampleNotice}
            </div>
          </div>

          {/* Category filter pills */}
          <div className="filter-bar" role="tablist" aria-label="Gallery categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`filter-pill ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              {t.gallery.allCategories}
            </button>
            {GALLERY_CATEGORIES.map((catKey) => (
              <button
                key={catKey}
                type="button"
                role="tab"
                aria-selected={activeCategory === catKey}
                className={`filter-pill ${activeCategory === catKey ? 'active' : ''}`}
                onClick={() => setActiveCategory(catKey)}
              >
                {t.gallery.categories[catKey]}
              </button>
            ))}
          </div>

          {/* Style filter & item counter */}
          <div className="gallery-toolbar">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                {t.gallery.styleFilterLabel}
              </span>
              {[
                { key: 'all', label: t.gallery.allStyles },
                { key: 'modern', label: t.common.modernStyle },
                { key: 'traditional', label: t.common.traditionalStyle },
                { key: 'industrial', label: t.common.industrialStyle },
              ].map((st) => (
                <button
                  key={st.key}
                  type="button"
                  className={`filter-pill ${activeStyle === st.key ? 'active' : ''}`}
                  style={{ padding: '0.35rem 0.78rem', fontSize: '0.82rem' }}
                  onClick={() => setActiveStyle(st.key)}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {t.gallery.showingCount} <strong>{filteredItems.length}</strong> {t.gallery.itemsLabel}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div
              className="card"
              style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}
            >
              {t.gallery.noResults}
            </div>
          ) : (
            <div className="grid-3">
              {filteredItems.map((item) => (
                <GalleryCard key={item.id} item={item} onSelect={setSelectedItem} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
      <GalleryLightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
