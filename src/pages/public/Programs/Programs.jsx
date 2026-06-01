import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../../components/ui';
import { mockPrograms } from '../../../data/mockPrograms';
import styles from './Programs.module.css';

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const StudentIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const ProgramIcon = ({ type }) => {
  const icons = {
    elementary: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
    secondary: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2"/>
        <polyline points="2 17 12 22 22 17"/>
        <polyline points="2 12 12 17 22 12"/>
      </svg>
    ),
    high: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5"/>
      </svg>
    ),
    language: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    tech: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
        <polygon points="10 8 16 11 10 14 10 8"/>
      </svg>
    ),
    softskill: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  };
  return icons[type] || icons.elementary;
};

const ProgramCard = ({ program, index, isVisible }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card 
      className={`${styles.programCard} ${isVisible ? styles.animateIn : ''}`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={styles.programCardInner}>
        <div 
          className={styles.programCardLeft}
          style={{ '--program-color': program.color }}
        >
          <div className={styles.programIconWrapper}>
            <ProgramIcon type={program.icon} />
          </div>
          <span className={styles.programHighlight}>{program.highlight}</span>
        </div>
        <div className={styles.programCardRight}>
          <div className={styles.programHeader}>
            <h3 className={styles.programTitle}>{program.title}</h3>
            <p className={styles.programSubtitle}>{program.subtitle}</p>
          </div>
          <p className={styles.programDescription}>{program.description}</p>
          <div className={styles.programFeatures}>
            {program.features.slice(0, expanded ? undefined : 3).map((feature, i) => (
              <div key={i} className={styles.featureItem}>
                <span className={styles.featureCheck}>
                  <CheckIcon />
                </span>
                <span>{feature}</span>
              </div>
            ))}
          </div>
          {program.features.length > 3 && (
            <button 
              className={styles.expandButton}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? 'Thu gọn' : `Xem thêm ${program.features.length - 3} điểm nổi bật`}
              <span className={`${styles.expandIcon} ${expanded ? styles.expanded : ''}`}>
                <ChevronDownIcon />
              </span>
            </button>
          )}
          <div className={styles.programMeta}>
            <div className={styles.metaItem}>
              <ClockIcon />
              <span>{program.duration}</span>
            </div>
            <div className={styles.metaItem}>
              <StudentIcon />
              <span>{program.age}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

const Programs = () => {
  const [heroVisible, setHeroVisible] = useState(false);
  const [programsVisible, setProgramsVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  
  const heroRef = useRef(null);
  const programsRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    
    const observers = [
      { ref: heroRef, setVisible: setHeroVisible },
      { ref: programsRef, setVisible: setProgramsVisible },
      { ref: ctaRef, setVisible: setCtaVisible },
    ];

    const observerInstances = observers.map(({ ref, setVisible }) => {
      if (ref.current) {
        const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }, observerOptions);
        observer.observe(ref.current);
        return observer;
      }
      return null;
    });

    return () => {
      observerInstances.forEach(obs => obs && obs.disconnect());
    };
  }, []);

  return (
    <div className={styles.programsPage}>
        {/* Page Hero */}
        <section ref={heroRef} className={`${styles.pageHeader} ${heroVisible ? styles.animateIn : ''}`}>
          <div className={styles.headerContainer}>
            <span className={styles.sectionTag}>Chương trình giáo dục</span>
            <h1 className={styles.pageTitle}>Chương trình học tập</h1>
            <p className={styles.pageSubtitle}>
              Những chương trình giáo dục chất lượng cao, đa dạng và toàn diện
            </p>
          </div>
        </section>

        {/* Programs Grid */}
        <section ref={programsRef} className={`${styles.programsSection} ${programsVisible ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.programsGrid}>
              {mockPrograms.map((program, index) => (
                <ProgramCard 
                  key={program.id} 
                  program={program}
                  index={index}
                  isVisible={programsVisible}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section ref={ctaRef} className={`${styles.ctaSection} ${ctaVisible ? styles.animateIn : ''}`}>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>Tìm hiểu về chương trình phù hợp</h2>
            <p className={styles.ctaDescription}>
              Liên hệ với chúng tôi để được tư vấn chi tiết về chương trình học phù hợp cho con bạn
            </p>
            <div className={styles.ctaActions}>
              <Link to="/contact" className={styles.ctaButtonPrimary}>
                Liên hệ tư vấn
                <ArrowRightIcon />
              </Link>
              <Link to="/admissions" className={styles.ctaButtonSecondary}>
                Xem thông tin tuyển sinh
              </Link>
            </div>
          </div>
        </section>
      </div>
  );
};

export default Programs;
