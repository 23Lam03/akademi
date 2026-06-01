import { useState, useEffect, useRef } from 'react';
import { Button } from '../../../components/ui';
import { mockGallery, galleryCategories } from '../../../data/mockGallery';
import styles from './Gallery.module.css';

const ZoomIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    <line x1="11" y1="8" x2="11" y2="14"/>
    <line x1="8" y1="11" x2="14" y2="11"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const ChevronLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const ImageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <circle cx="8.5" cy="8.5" r="1.5"/>
    <polyline points="21 15 16 10 5 21"/>
  </svg>
);

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [visibleImages, setVisibleImages] = useState(8);
  const galleryRefs = useRef([]);

  const filteredGallery = activeCategory === 'Tất cả'
    ? mockGallery
    : mockGallery.filter(img => img.category === activeCategory);

  const displayedImages = filteredGallery.slice(0, visibleImages);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    galleryRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [displayedImages.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;

      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, lightboxIndex, filteredGallery]);

  useEffect(() => {
    if (lightboxOpen) {
      document.body.classList.add('scroll-lock');
    } else {
      document.body.classList.remove('scroll-lock');
    }
    return () => document.body.classList.remove('scroll-lock');
  }, [lightboxOpen]);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? filteredGallery.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === filteredGallery.length - 1 ? 0 : prev + 1
    );
  };

  const handleLoadMore = () => {
    setVisibleImages((prev) => prev + 4);
  };

  return (
    <div className={styles.galleryPage}>
        {/* Page Hero */}
        <section className={styles.pageHero}>
          <div className={styles.heroBg}>
            <div className={styles.heroBgGradient} />
            <div className={styles.heroBgShape1} />
            <div className={styles.heroBgShape2} />
          </div>
          <div className={styles.heroContainer}>
            <span className={styles.heroTag}>
              <ImageIcon />
              Bộ sưu tập
            </span>
            <h1 className={styles.heroTitle}>Thư viện hình ảnh</h1>
            <p className={styles.heroSubtitle}>
              Khám phá những khoảnh khắc đáng nhớ tại Akademi
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className={styles.filterSection}>
          <div className={styles.filterContainer}>
            <div className={styles.filterButtons}>
              {galleryCategories.map((category) => (
                <button
                  key={category}
                  className={`${styles.filterBtn} ${activeCategory === category ? styles.filterBtnActive : ''}`}
                  onClick={() => {
                    setActiveCategory(category);
                    setVisibleImages(8);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Masonry Grid */}
        <section className={styles.gallerySection}>
          <div className={styles.galleryContainer}>
            <div className={styles.masonryGrid}>
              {displayedImages.map((image, index) => (
                <div
                  key={image.id}
                  ref={(el) => (galleryRefs.current[index] = el)}
                  className={`${styles.imageItem} ${styles[image.height]}`}
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className={styles.galleryImg}
                    loading="lazy"
                  />
                  <div className={styles.imageOverlay}>
                    <ZoomIcon />
                  </div>
                  <div className={styles.imageCaption}>
                    <span className={styles.imageTitle}>{image.title}</span>
                    <span className={styles.imageCategory}>{image.category}</span>
                  </div>
                </div>
              ))}
            </div>

            {visibleImages < filteredGallery.length && (
              <div className={styles.loadMoreSection}>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleLoadMore}
                >
                  Xem thêm hình ảnh ({filteredGallery.length - visibleImages} còn lại)
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Lightbox */}
        {lightboxOpen && (
          <div className={styles.lightbox}>
            <button
              className={styles.lightboxClose}
              onClick={closeLightbox}
              aria-label="Đóng"
            >
              <CloseIcon />
            </button>

            <button
              className={styles.lightboxPrev}
              onClick={handlePrev}
              aria-label="Hình trước"
            >
              <ChevronLeftIcon />
            </button>

            <button
              className={styles.lightboxNext}
              onClick={handleNext}
              aria-label="Hình sau"
            >
              <ChevronRightIcon />
            </button>

            <div className={styles.lightboxContent}>
              <img
                src={filteredGallery[lightboxIndex].src}
                alt={filteredGallery[lightboxIndex].title}
                className={styles.lightboxImg}
              />
              <div className={styles.lightboxCaption}>
                <h3 className={styles.lightboxTitle}>
                  {filteredGallery[lightboxIndex].title}
                </h3>
                <span className={styles.lightboxCategory}>
                  {filteredGallery[lightboxIndex].category}
                </span>
              </div>
            </div>

            <div className={styles.lightboxCounter}>
              {lightboxIndex + 1} / {filteredGallery.length}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaBg}>
            <div className={styles.ctaBg1} />
            <div className={styles.ctaBg2} />
          </div>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>Muốn xem thêm?</h2>
            <p className={styles.ctaDescription}>
              Theo dõi fanpage của chúng tôi để cập nhật những hình ảnh mới nhất từ các sự kiện và hoạt động tại Akademi.
            </p>
            <div className={styles.ctaActions}>
              <a href="/news" className={styles.ctaBtn}>
                Xem tin tức & sự kiện
              </a>
            </div>
          </div>
        </section>
      </div>
  );
};

export default Gallery;
