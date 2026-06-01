import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Card, Button, Badge } from '../../../components/ui';
import { mockNews, newsCategories } from '../../../data/mockNews';
import styles from './News.module.css';

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const ChevronLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const useIntersectionObserver = (options = {}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
};

const ITEMS_PER_PAGE = 6;

const News = () => {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [currentPage, setCurrentPage] = useState(1);
  const [headerRef, headerVisible] = useIntersectionObserver();
  const [featuredRef, featuredVisible] = useIntersectionObserver();
  const [gridRef, gridVisible] = useIntersectionObserver();
  const [paginationRef, paginationVisible] = useIntersectionObserver();

  const filteredNews = activeCategory === 'Tất cả'
    ? mockNews.filter(article => !article.featured)
    : mockNews.filter(article => article.category === activeCategory && !article.featured);

  const featuredArticle = mockNews.find(article => article.featured) || mockNews[0];

  const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentNews = filteredNews.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getCategoryBadgeVariant = (category) => {
    switch (category) {
      case 'Tin tức':
        return 'primary';
      case 'Sự kiện':
        return 'success';
      case 'Thông báo':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const imageGradients = [
    'linear-gradient(135deg, #4F46E5 0%, #8B5CF6 100%)',
    'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
    'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)',
    'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
    'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
  ];

  return (
    <div className={styles.newsPage}>
        {/* Page Header */}
        <section className={styles.pageHeader} ref={headerRef}>
          <div className={styles.headerContainer}>
            <h1 className={styles.pageTitle}>Tin tức & Sự kiện</h1>
            <p className={styles.pageSubtitle}>
              Cập nhật những tin tức mới nhất từ Akademi
            </p>
          </div>
        </section>

        {/* Featured Article */}
        <section className={styles.featuredSection} ref={featuredRef}>
          <div className={styles.sectionContainer}>
            <div className={`${styles.featuredLabel} ${featuredVisible ? styles.animateIn : ''}`}>
              <span className={styles.featuredLabelDot} />
              Tin nổi bật
            </div>
            <Link to="/news" className={`${styles.featuredCard} ${featuredVisible ? styles.animateIn : ''}`} style={{ animationDelay: '100ms' }}>
              <div className={styles.featuredImage} style={{ background: imageGradients[0] }}>
                <div className={styles.featuredImageOverlay}>
                  <span className={styles.featuredImageText}>Tin nổi bật</span>
                </div>
              </div>
              <div className={styles.featuredContent}>
                <Badge variant="primary" size="md" className={styles.featuredBadge}>
                  {featuredArticle.category}
                </Badge>
                <h2 className={styles.featuredTitle}>{featuredArticle.title}</h2>
                <p className={styles.featuredExcerpt}>{featuredArticle.excerpt}</p>
                <div className={styles.featuredMeta}>
                  <span className={styles.metaItem}>
                    <CalendarIcon />
                    {featuredArticle.date}
                  </span>
                  <span className={styles.metaDivider}>•</span>
                  <span className={styles.metaItem}>
                    <ClockIcon />
                    {featuredArticle.readTime}
                  </span>
                  <span className={styles.metaDivider}>•</span>
                  <span className={styles.metaItem}>
                    {featuredArticle.author}
                  </span>
                </div>
                <div className={styles.featuredAction}>
                  Đọc tiếp <ArrowRightIcon />
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Filter & News Grid */}
        <section className={styles.newsSection} ref={gridRef}>
          <div className={styles.sectionContainer}>
            {/* Category Filter */}
            <div className={`${styles.categoryFilter} ${gridVisible ? styles.animateIn : ''}`}>
              {newsCategories.map((category) => (
                <button
                  key={category}
                  className={`${styles.filterButton} ${activeCategory === category ? styles.filterButtonActive : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                  {category !== 'Tất cả' && (
                    <span className={styles.filterCount}>
                      {category === 'Tin tức' ? 4 : category === 'Sự kiện' ? 3 : 1}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* News Grid */}
            <div className={styles.newsGrid}>
              {currentNews.map((article, index) => (
                <Link
                  to="/news"
                  key={article.id}
                  className={`${styles.newsCard} ${gridVisible ? styles.animateIn : ''}`}
                  style={{ animationDelay: `${(index + 1) * 80}ms` }}
                >
                  <div className={styles.newsImage} style={{ background: imageGradients[(index + 1) % imageGradients.length] }}>
                    <span className={styles.newsImageText}>Ảnh {index + 1}</span>
                  </div>
                  <div className={styles.newsBody}>
                    <Badge 
                      variant={getCategoryBadgeVariant(article.category)} 
                      size="sm"
                      className={styles.newsBadge}
                    >
                      {article.category}
                    </Badge>
                    <h3 className={styles.newsTitle}>{article.title}</h3>
                    <p className={styles.newsExcerpt}>{article.excerpt}</p>
                    <div className={styles.newsMeta}>
                      <span className={styles.metaItem}>
                        <CalendarIcon />
                        {article.date}
                      </span>
                      <span className={styles.metaDivider}>•</span>
                      <span className={styles.metaItem}>
                        <ClockIcon />
                        {article.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {currentNews.length === 0 && (
              <div className={styles.noResults}>
                <p>Không có tin tức nào trong danh mục này.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className={`${styles.pagination} ${paginationVisible ? styles.animateIn : ''}`} ref={paginationRef}>
                <button
                  className={styles.paginationBtn}
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeftIcon />
                  Trước
                </button>
                
                <div className={styles.pageNumbers}>
                  {getPageNumbers().map((page, index) => (
                    typeof page === 'number' ? (
                      <button
                        key={index}
                        className={`${styles.pageButton} ${currentPage === page ? styles.pageButtonActive : ''}`}
                        onClick={() => handlePageChange(page)}
                      >
                        {page}
                      </button>
                    ) : (
                      <span key={index} className={styles.pageEllipsis}>...</span>
                    )
                  ))}
                </div>
                
                <button
                  className={styles.paginationBtn}
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Sau
                  <ChevronRightIcon />
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
  );
};

export default News;
