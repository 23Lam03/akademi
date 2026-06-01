import { useState, useEffect, useRef } from 'react';
import { Card, Button, Input, Badge } from '../../../components/ui';
import { mockTeachers, subjects } from '../../../data/mockTeachersPublic';
import styles from './TeachersPublic.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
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

const statsData = [
  { value: '300+', label: 'Giáo viên' },
  { value: '100%', label: 'Trình độ trên chuẩn' },
  { value: '50+', label: 'Giáo viên quốc tế' },
  { value: '14+', label: 'Năm kinh nghiệm' },
];

const TeachersPublic = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSubject, setActiveSubject] = useState('Tất cả');
  const [statsRef, statsVisible] = useIntersectionObserver();
  const [searchRef, searchVisible] = useIntersectionObserver();
  const [gridRef, gridVisible] = useIntersectionObserver();
  const [featuredRef, featuredVisible] = useIntersectionObserver();
  const [ctaRef, ctaVisible] = useIntersectionObserver();

  const filteredTeachers = mockTeachers.filter((teacher) => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = activeSubject === 'Tất cả' || teacher.subject === activeSubject;
    return matchesSearch && matchesSubject;
  });

  const featuredTeacher = mockTeachers[0];

  return (
    <div className={styles.teachersPage}>
        {/* Page Header */}
        <section className={styles.pageHeader}>
          <div className={styles.headerContainer}>
            <h1 className={styles.pageTitle}>Đội ngũ giáo viên</h1>
            <p className={styles.pageSubtitle}>
              Đội ngũ giáo viên giàu kinh nghiệm, tâm huyết với nghề
            </p>
          </div>
        </section>

        {/* Stats Bar */}
        <section className={styles.statsSection} ref={statsRef}>
          <div className={styles.statsContainer}>
            {statsData.map((stat, i) => (
              <div
                key={i}
                className={`${styles.statItem} ${statsVisible ? styles.animateIn : ''}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Search & Filter Section */}
        <section className={styles.filterSection} ref={searchRef}>
          <div className={styles.sectionContainer}>
            <div className={`${styles.searchWrapper} ${searchVisible ? styles.animateIn : ''}`}>
              <Input
                type="text"
                placeholder="Tìm kiếm giáo viên..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={SearchIcon}
                className={styles.searchInput}
              />
            </div>

            <div className={`${styles.filterTabs} ${searchVisible ? styles.animateIn : ''}`} style={{ animationDelay: '100ms' }}>
              {subjects.map((subject) => (
                <button
                  key={subject}
                  className={`${styles.filterTab} ${activeSubject === subject ? styles.filterTabActive : ''}`}
                  onClick={() => setActiveSubject(subject)}
                >
                  {subject}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Teachers Grid */}
        <section className={styles.teachersSection} ref={gridRef}>
          <div className={styles.sectionContainer}>
            <div className={styles.resultsCount}>
              <span>{filteredTeachers.length} giáo viên</span>
            </div>

            <div className={styles.teachersGrid}>
              {filteredTeachers.map((teacher, index) => (
                <div
                  key={teacher.id}
                  className={`${styles.teacherCard} ${gridVisible ? styles.animateIn : ''}`}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className={styles.teacherCardInner}>
                    <div className={styles.teacherAvatar} style={{ background: `linear-gradient(135deg, ${teacher.color}, ${teacher.color}aa)` }}>
                      {teacher.avatar}
                    </div>
                    <div className={styles.teacherContent}>
                      <h3 className={styles.teacherName}>{teacher.name}</h3>
                      <Badge variant="primary" size="sm" className={styles.subjectBadge}>
                        {teacher.subject}
                      </Badge>
                      <div className={styles.teacherMeta}>
                        <span>{teacher.degree}</span>
                        <span className={styles.metaDot}>•</span>
                        <span>{teacher.experience}</span>
                      </div>
                      <p className={styles.teacherBio}>{teacher.bio}</p>
                      <div className={styles.teacherSpecialties}>
                        {teacher.specialties.slice(0, 3).map((specialty, i) => (
                          <span key={i} className={styles.specialtyTag}>{specialty}</span>
                        ))}
                      </div>
                      <a href={`mailto:${teacher.email}`} className={styles.teacherEmail}>
                        <MailIcon />
                        <span>{teacher.email}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredTeachers.length === 0 && (
              <div className={styles.noResults}>
                <p>Không tìm thấy giáo viên nào phù hợp.</p>
              </div>
            )}
          </div>
        </section>

        {/* Featured Teacher */}
        <section className={styles.featuredSection} ref={featuredRef}>
          <div className={styles.sectionContainer}>
            <div className={`${styles.sectionHeader} ${featuredVisible ? styles.animateIn : ''}`}>
              <span className={styles.sectionTag}>Nổi bật</span>
              <h2 className={styles.sectionTitle}>Giáo viên tiêu biểu</h2>
              <p className={styles.sectionSubtitle}>
                Những giáo viên xuất sắc với nhiều đóng góp cho cộng đồng học đường
              </p>
            </div>

            <div className={`${styles.featuredCard} ${featuredVisible ? styles.animateIn : ''}`} style={{ animationDelay: '100ms' }}>
              <div className={styles.featuredAvatar} style={{ background: `linear-gradient(135deg, ${featuredTeacher.color}, ${featuredTeacher.color}aa)` }}>
                {featuredTeacher.avatar}
              </div>
              <div className={styles.featuredContent}>
                <div className={styles.featuredBadge}>
                  <Badge variant="primary">{featuredTeacher.subject}</Badge>
                </div>
                <h3 className={styles.featuredName}>{featuredTeacher.name}</h3>
                <div className={styles.featuredMeta}>
                  <span>{featuredTeacher.degree}</span>
                  <span className={styles.metaDot}>•</span>
                  <span>{featuredTeacher.experience}</span>
                </div>
                <p className={styles.featuredBio}>{featuredTeacher.bio}</p>
                <div className={styles.featuredSpecialties}>
                  {featuredTeacher.specialties.map((specialty, i) => (
                    <span key={i} className={styles.featuredSpecialtyTag}>{specialty}</span>
                  ))}
                </div>
                <a href={`mailto:${featuredTeacher.email}`} className={styles.featuredEmail}>
                  <MailIcon />
                  <span>{featuredTeacher.email}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection} ref={ctaRef}>
          <div className={styles.ctaContainer}>
            <div className={`${styles.ctaContent} ${ctaVisible ? styles.animateIn : ''}`}>
              <h2 className={styles.ctaTitle}>Gặp gỡ đội ngũ của chúng tôi</h2>
              <p className={styles.ctaDescription}>
                Đăng ký tham quan trường để trò chuyện trực tiếp với các giáo viên và tìm hiểu thêm về phương pháp giảng dạy.
              </p>
              <Button variant="white" size="lg" rightIcon={ArrowRightIcon}>
                Liên hệ ngay
              </Button>
            </div>
          </div>
        </section>
      </div>
  );
};

export default TeachersPublic;
