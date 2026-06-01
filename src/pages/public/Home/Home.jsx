import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Card, Button } from '../../../components/ui';
import { mockNews } from '../../../data/mockNews';
import { mockEvents } from '../../../data/mockEvents';
import { mockTeachers } from '../../../data/mockTeachersPublic';
import { mockPrograms } from '../../../data/mockPrograms';
import { mockTestimonials } from '../../../data/mockTestimonials';
import { mockGallery } from '../../../data/mockGallery';
import styles from './Home.module.css';

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);
const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const QuoteIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" opacity="0.1">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
  </svg>
);
const ChevronLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const ChevronRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const MinusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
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

const ProgramIcons = {
  elementary: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
      <circle cx="12" cy="9" r="2"/>
      <path d="M12 11v4"/>
    </svg>
  ),
  secondary: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
      <path d="M9 22v-4h6v4"/>
      <path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01"/>
    </svg>
  ),
  high: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5"/>
    </svg>
  ),
  language: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
      <path d="M2 12h20"/>
    </svg>
  ),
  tech: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  softskill: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
};

const statsData = [
  { value: '5000+', label: 'Học sinh', color: '#4F46E5' },
  { value: '300+', label: 'Giáo viên', color: '#8B5CF6' },
  { value: '150+', label: 'Lớp học', color: '#10B981' },
  { value: '98%', label: 'Tỷ lệ tốt nghiệp', color: '#F59E0B' },
];

const featuresData = [
  { icon: 'users', title: 'Quản lý học sinh', desc: 'Theo dõi hồ sơ, điểm số, chuyên cần và phát triển toàn diện của từng học sinh.' },
  { icon: 'graduation', title: 'Quản lý giáo viên', desc: 'Quản lý thông tin, lịch giảng dạy và đánh giá hiệu suất công tác của giáo viên.' },
  { icon: 'building', title: 'Quản lý lớp học', desc: 'Tổ chức lớp học, phân công giáo viên và quản lý thời khóa biểu linh hoạt.' },
  { icon: 'wallet', title: 'Quản lý học phí', desc: 'Tự động hóa việc thu học phí, xuất hóa đơn và báo cáo tài chính minh bạch.' },
  { icon: 'book', title: 'Quản lý thư viện', desc: 'Hệ thống mượn trả sách trực tuyến, quản lý kho sách và danh mục tài liệu.' },
  { icon: 'box', title: 'Quản lý tài sản', desc: 'Kiểm kê và theo dõi tài sản thiết bị trường học một cách khoa học và hiệu quả.' },
  { icon: 'chart', title: 'Quản lý điểm số', desc: 'Nhập điểm, tính trung bình, xếp loại và xuất báo cáo học tập nhanh chóng.' },
  { icon: 'calendar', title: 'Quản lý thời khóa biểu', desc: 'Lập và điều chỉnh thời khóa biểu tự động, hỗ trợ đa dạng ràng buộc.' },
];

const FeatureIcons = {
  users: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  graduation: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5"/>
    </svg>
  ),
  building: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
      <path d="M9 22v-4h6v4"/>
      <path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01"/>
    </svg>
  ),
  wallet: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
      <line x1="1" y1="10" x2="23" y2="10"/>
    </svg>
  ),
  book: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>
  ),
  box: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  ),
  chart: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
  calendar: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
};

const achievementsData = [
  { number: '150+', label: 'Giải thưởng quốc gia', desc: 'Các cuộc thi học sinh giỏi, khoa học kỹ thuật, thể thao' },
  { number: '95%', label: 'Học sinh đạt giải', desc: 'Tỷ lệ học sinh tham gia các cuộc thi cấp quốc gia đạt giải' },
  { number: '50+', label: 'Học bổng quốc tế', desc: 'Học bổng từ các đại học hàng đầu thế giới mỗi năm' },
  { number: '100%', label: 'Đạt chuẩn quốc tế', desc: 'Các chương trình Cambridge đạt chứng nhận quốc tế' },
];

const faqsData = [
  { q: 'Làm thế nào để đăng ký nhập học cho con?', a: 'Quý phụ huynh có thể đăng ký trực tuyến qua website của trường hoặc đến trực tiếp tại phòng Tuyển sinh. Đội ngũ tư vấn sẽ hỗ trợ quý phụ huynh trong suốt quá trình đăng ký, từ việc chuẩn bị hồ sơ đến hoàn tất thủ tục nhập học.' },
  { q: 'Học phí tại Akademi là bao nhiêu?', a: 'Học phí tại Akademi tùy thuộc vào từng cấp học. Khối Tiểu học: 7 triệu/tháng, THCS: 8.5 triệu/tháng, THPT: 10 triệu/tháng. Học phí đã bao gồm các hoạt động ngoại khóa cơ bản. Liên hệ phòng Tuyển sinh để được tư vấn chi tiết.' },
  { q: 'Lịch học của con như thế nào?', a: 'Lịch học được thiết kế khoa học và cân bằng: Buổi sáng từ 7h00 - 11h30 và buổi chiều từ 13h00 - 17h00. Thứ 7 chỉ học buổi sáng với các hoạt động ngoại khóa. Lịch học chi tiết được thông báo vào đầu mỗi năm học.' },
  { q: 'Trường có những hoạt động ngoại khóa nào?', a: 'Akademi cung cấp hơn 50 hoạt động ngoại khóa bao gồm: các câu lạc bộ thể thao (bóng đá, bơi lội, cầu lông), CLB âm nhạc, hội họa, robotics, debate, STEM, và nhiều hoạt động tình nguyện khác. Học sinh có thể tham gia nhiều CLB theo sở thích.' },
  { q: 'Chương trình Cambridge có gì đặc biệt?', a: 'Chương trình Cambridge là chương trình giáo dục quốc tế được công nhận toàn cầu. Học sinh được học theo tiêu chuẩn Cambridge, tham gia kỳ thi IGCSE và A-Level, và được chuẩn bị tốt cho việc học tại các đại học quốc tế hàng đầu.' },
];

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

const Home = () => {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [faqSearch, setFaqSearch] = useState('');
  const [statsRef, statsVisible] = useIntersectionObserver();
  const [featuresRef, featuresVisible] = useIntersectionObserver();
  const [programsRef, programsVisible] = useIntersectionObserver();
  const [teachersRef, teachersVisible] = useIntersectionObserver();
  const [achievementsRef, achievementsVisible] = useIntersectionObserver();
  const [newsRef, newsVisible] = useIntersectionObserver();
  const [testimonialsRef, testimonialsVisible] = useIntersectionObserver();
  const [faqRef, faqVisible] = useIntersectionObserver();

  const featuredTeachers = mockTeachers.slice(0, 8);
  const featuredNews = mockNews.slice(0, 6);
  const upcomingEvents = mockEvents.slice(0, 6);
  const featuredPrograms = mockPrograms.slice(0, 6);

  const filteredFaqs = faqSearch
    ? faqsData.filter(f => f.q.toLowerCase().includes(faqSearch.toLowerCase()))
    : faqsData;

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % mockTestimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + mockTestimonials.length) % mockTestimonials.length);
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.classList.add('scroll-lock');
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.classList.remove('scroll-lock');
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev + 1) % mockGallery.length);
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev - 1 + mockGallery.length) % mockGallery.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  const currentTestimonial = mockTestimonials[testimonialIndex];

  return (
    <div className={styles.homePage}>

        {/* ============================================================
            HERO SECTION
        ============================================================ */}
        <section className={styles.hero}>
          <div className={styles.heroBg}>
            <div className={styles.heroBgGradient} />
            <div className={styles.heroBgShape1} />
            <div className={styles.heroBgShape2} />
            <div className={styles.heroBgShape3} />
          </div>
          <div className={styles.heroContainer}>
            <div className={styles.heroContent}>
              <div className={styles.heroBadge}>
                <span className={styles.heroBadgeDot} />
                Nền tảng quản lý giáo dục hàng đầu
              </div>
              <h1 className={styles.heroTitle}>
                Nền tảng quản lý giáo dục<br />
                <span className={styles.heroTitleGradient}>hiện đại dành cho trường học</span>
              </h1>
              <p className={styles.heroSubtitle}>
                Giúp nhà trường, giáo viên và học sinh quản lý việc học tập một cách hiệu quả.
              </p>
              <div className={styles.heroActions}>
                <Link to="/register" className={styles.heroBtnPrimary}>
                  Khám phá ngay <ArrowRightIcon />
                </Link>
                <Link to="/login" className={styles.heroBtnSecondary}>
                  Đăng nhập
                </Link>
              </div>
              <div className={styles.heroStats}>
                <div className={styles.heroStatItem}>
                  <span className={styles.heroStatValue}>5K+</span>
                  <span className={styles.heroStatLabel}>Học sinh</span>
                </div>
                <div className={styles.heroStatDivider} />
                <div className={styles.heroStatItem}>
                  <span className={styles.heroStatValue}>300+</span>
                  <span className={styles.heroStatLabel}>Giáo viên</span>
                </div>
                <div className={styles.heroStatDivider} />
                <div className={styles.heroStatItem}>
                  <span className={styles.heroStatValue}>98%</span>
                  <span className={styles.heroStatLabel}>Tốt nghiệp</span>
                </div>
              </div>
            </div>
            <div className={styles.heroVisual}>
              <div className={styles.heroCard}>
                <div className={styles.heroFloatingCard1}>
                  <div className={styles.floatingCardIcon} style={{ background: 'linear-gradient(135deg, #4F46E5, #8B5CF6)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5"/></svg>
                  </div>
                  <div>
                    <div className={styles.floatingCardTitle}>Học sinh mới</div>
                    <div className={styles.floatingCardSub}>+128 học sinh</div>
                  </div>
                  <span className={styles.floatingCardBadge}>+12%</span>
                </div>
                <div className={styles.heroFloatingCard2}>
                  <div className={styles.floatingCardIcon} style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <div>
                    <div className={styles.floatingCardTitle}>Điểm trung bình</div>
                    <div className={styles.floatingCardSub}>8.5 / 10</div>
                  </div>
                  <span className={styles.floatingCardBadgeGreen}>+5%</span>
                </div>
                <div className={styles.heroFloatingCard3}>
                  <div className={styles.floatingCardIcon} style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  </div>
                  <div>
                    <div className={styles.floatingCardTitle}>Sự kiện sắp tới</div>
                    <div className={styles.floatingCardSub}>6 sự kiện</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            STATISTICS SECTION
        ============================================================ */}
        <section className={styles.statsSection} ref={statsRef}>
          <div className={styles.statsContainer}>
            {statsData.map((stat, i) => (
              <div
                key={i}
                className={`${styles.statCard} ${statsVisible ? styles.animateIn : ''}`}
                style={{ animationDelay: `${i * 100}ms`, '--accent-color': stat.color }}
              >
                <div className={styles.statNumber}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            FEATURES SECTION
        ============================================================ */}
        <section className={styles.section} ref={featuresRef}>
          <div className={styles.sectionContainer}>
            <div className={`${styles.sectionHeader} ${featuresVisible ? styles.animateIn : ''}`}>
              <span className={styles.sectionTag}>Tính năng</span>
              <h2 className={styles.sectionTitle}>Quản lý toàn diện,<br />hiệu quả vượt trội</h2>
              <p className={styles.sectionSubtitle}>
                Hệ thống quản lý học tập thông minh, giúp nhà trường vận hành trơn tru và nâng cao chất lượng giáo dục.
              </p>
            </div>
            <div className={styles.featuresGrid}>
              {featuresData.map((feature, i) => {
                const Icon = FeatureIcons[feature.icon];
                return (
                  <div
                    key={i}
                    className={`${styles.featureCard} ${featuresVisible ? styles.animateIn : ''}`}
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className={styles.featureIcon}>
                      <Icon />
                    </div>
                    <h3 className={styles.featureTitle}>{feature.title}</h3>
                    <p className={styles.featureDesc}>{feature.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            PROGRAMS SECTION
        ============================================================ */}
        <section className={styles.sectionAlt} ref={programsRef}>
          <div className={styles.sectionContainer}>
            <div className={`${styles.sectionHeader} ${programsVisible ? styles.animateIn : ''}`}>
              <span className={styles.sectionTag}>Chương trình</span>
              <h2 className={styles.sectionTitle}>Các chương trình đào tạo</h2>
              <p className={styles.sectionSubtitle}>
                Đa dạng chương trình giáo dục từ bậc Tiểu học đến Trung học Phổ thông, đáp ứng mọi nhu cầu học tập.
              </p>
            </div>
            <div className={styles.programsGrid}>
              {featuredPrograms.map((program, i) => {
                const IconComponent = ProgramIcons[program.icon];
                return (
                  <div
                    key={program.id}
                    className={`${styles.programCard} ${programsVisible ? styles.animateIn : ''}`}
                    style={{ animationDelay: `${i * 100}ms`, '--program-color': program.color }}
                  >
                    <div className={styles.programCardHeader} style={{ background: `${program.color}15` }}>
                      <div className={styles.programIconWrap} style={{ background: `${program.color}20`, color: program.color }}>
                        <IconComponent />
                      </div>
                      <span className={styles.programBadge}>{program.highlight}</span>
                    </div>
                    <div className={styles.programCardBody}>
                      <h3 className={styles.programCardTitle}>{program.title}</h3>
                      <p className={styles.programCardDesc}>{program.description}</p>
                      <div className={styles.programMeta}>
                        <span>{program.duration}</span>
                        <span>{program.age}</span>
                        <span>{program.classes}</span>
                      </div>
                      <Link to="/programs" className={styles.programCardLink}>
                        Tìm hiểu thêm <ArrowRightIcon />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            TEACHERS SECTION
        ============================================================ */}
        <section className={styles.section} ref={teachersRef}>
          <div className={styles.sectionContainer}>
            <div className={`${styles.sectionHeader} ${teachersVisible ? styles.animateIn : ''}`}>
              <span className={styles.sectionTag}>Đội ngũ</span>
              <h2 className={styles.sectionTitle}>Giáo viên nổi bật</h2>
              <p className={styles.sectionSubtitle}>
                Đội ngũ giáo viên giàu kinh nghiệm, tâm huyết, được đào tạo chuyên môn và cam kết mang đến chất lượng giáo dục tốt nhất.
              </p>
            </div>
            <div className={styles.teachersGrid}>
              {featuredTeachers.map((teacher, i) => (
                <div
                  key={teacher.id}
                  className={`${styles.teacherCard} ${teachersVisible ? styles.animateIn : ''}`}
                  style={{ animationDelay: `${i * 80}ms`, '--teacher-color': teacher.color }}
                >
                  <div className={styles.teacherAvatar} style={{ background: `linear-gradient(135deg, ${teacher.color}, ${teacher.color}aa)` }}>
                    {teacher.avatar}
                  </div>
                  <div className={styles.teacherInfo}>
                    <h3 className={styles.teacherName}>{teacher.name}</h3>
                    <span className={styles.teacherSubject}>{teacher.subject}</span>
                    <div className={styles.teacherMeta}>
                      <span>{teacher.degree}</span>
                      <span className={styles.metaDot}>•</span>
                      <span>{teacher.experience}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.sectionFooter}>
              <Link to="/teachers" className={styles.sectionBtn}>
                Xem tất cả giáo viên <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
            ACHIEVEMENTS SECTION
        ============================================================ */}
        <section className={styles.achievementSection} ref={achievementsRef}>
          <div className={styles.sectionContainer}>
            <div className={`${styles.sectionHeader} ${achievementsVisible ? styles.animateIn : ''}`}>
              <span className={styles.sectionTagWhite}>Thành tựu</span>
              <h2 className={styles.sectionTitleWhite}>Thành tựu nổi bật</h2>
              <p className={styles.sectionSubtitleWhite}>
                Những con số ấn tượng minh chứng cho chất lượng giáo dục xuất sắc tại Akademi.
              </p>
            </div>
            <div className={styles.achievementsGrid}>
              {achievementsData.map((item, i) => (
                <div
                  key={i}
                  className={`${styles.achievementCard} ${achievementsVisible ? styles.animateIn : ''}`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className={styles.achievementNumber}>{item.number}</div>
                  <div className={styles.achievementLabel}>{item.label}</div>
                  <div className={styles.achievementDesc}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            NEWS SECTION
        ============================================================ */}
        <section className={styles.sectionAlt} ref={newsRef}>
          <div className={styles.sectionContainer}>
            <div className={`${styles.sectionHeader} ${newsVisible ? styles.animateIn : ''}`}>
              <span className={styles.sectionTag}>Tin tức</span>
              <h2 className={styles.sectionTitle}>Tin tức & Sự kiện</h2>
              <p className={styles.sectionSubtitle}>
                Cập nhật những tin tức mới nhất về hoạt động, sự kiện và thành tích tại Akademi.
              </p>
            </div>
            <div className={styles.newsGrid}>
              {featuredNews.map((article, i) => (
                <Link
                  to={`/news`}
                  key={article.id}
                  className={`${styles.newsCard} ${newsVisible ? styles.animateIn : ''}`}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className={styles.newsImage} style={{ background: `linear-gradient(135deg, ${['#4F46E5', '#8B5CF6', '#10B981', '#F59E0B', '#EC4899', '#3B82F6'][i % 6]}20, ${['#4F46E5', '#8B5CF6', '#10B981', '#F59E0B', '#EC4899', '#3B82F6'][i % 6]}40)` }}>
                    <span className={styles.newsImageText}>Ảnh {i + 1}</span>
                  </div>
                  <div className={styles.newsBody}>
                    <span className={styles.newsCategory} style={{ background: `${['#4F46E5', '#8B5CF6', '#10B981', '#F59E0B', '#EC4899', '#3B82F6'][i % 6]}15`, color: ['#4F46E5', '#8B5CF6', '#10B981', '#F59E0B', '#EC4899', '#3B82F6'][i % 6] }}>
                      {article.category}
                    </span>
                    <h3 className={styles.newsTitle}>{article.title}</h3>
                    <p className={styles.newsExcerpt}>{article.excerpt}</p>
                    <div className={styles.newsMeta}>
                      <span>{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className={styles.sectionFooter}>
              <Link to="/news" className={styles.sectionBtn}>
                Xem tất cả tin tức <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
            EVENTS SECTION
        ============================================================ */}
        <section className={styles.section}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Sự kiện</span>
              <h2 className={styles.sectionTitle}>Sự kiện sắp diễn ra</h2>
              <p className={styles.sectionSubtitle}>
                Những sự kiện và hoạt động hấp dẫn đang chờ đón học sinh và phụ huynh.
              </p>
            </div>
            <div className={styles.eventsGrid}>
              {upcomingEvents.map((event, i) => (
                <div key={event.id} className={styles.eventCard}>
                  <div className={styles.eventDateBadge} style={{ background: event.color }}>
                    <span className={styles.eventDay}>{event.day}</span>
                    <span className={styles.eventMonth}>{event.month}</span>
                  </div>
                  <div className={styles.eventBody}>
                    <span className={styles.eventType} style={{ background: `${event.color}15`, color: event.color }}>{event.type}</span>
                    <h3 className={styles.eventTitle}>{event.title}</h3>
                    <p className={styles.eventDesc}>{event.description}</p>
                    <div className={styles.eventMeta}>
                      <span>{event.time}</span>
                      <span>•</span>
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.sectionFooter}>
              <Link to="/events" className={styles.sectionBtn}>
                Xem tất cả sự kiện <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
            GALLERY SECTION
        ============================================================ */}
        <section className={styles.sectionAlt}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Thư viện ảnh</span>
              <h2 className={styles.sectionTitle}>Khoảnh khắc tại Akademi</h2>
              <p className={styles.sectionSubtitle}>
                Những khoảnh khắc đáng nhớ từ các hoạt động học tập, sự kiện và đời sống tại trường.
              </p>
            </div>
            <div className={styles.galleryGrid}>
              {mockGallery.slice(0, 8).map((image, i) => (
                <div
                  key={image.id}
                  className={`${styles.galleryItem} ${styles[image.height]}`}
                  onClick={() => openLightbox(i)}
                >
                  <img src={image.src} alt={image.title} className={styles.galleryImg} />
                  <div className={styles.galleryOverlay}>
                    <ZoomIcon />
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.sectionFooter}>
              <Link to="/gallery" className={styles.sectionBtn}>
                Xem thư viện ảnh <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
            TESTIMONIALS SECTION
        ============================================================ */}
        <section className={styles.section} ref={testimonialsRef}>
          <div className={styles.sectionContainer}>
            <div className={`${styles.sectionHeader} ${testimonialsVisible ? styles.animateIn : ''}`}>
              <span className={styles.sectionTag}>Đánh giá</span>
              <h2 className={styles.sectionTitle}>Họ cảm nói gì về Akademi</h2>
              <p className={styles.sectionSubtitle}>
                Những lời chia sẻ từ học sinh, phụ huynh và giáo viên về trải nghiệm tại Akademi.
              </p>
            </div>
            <div className={`${styles.testimonialContainer} ${testimonialsVisible ? styles.animateIn : ''}`}>
              <button className={styles.testimonialNav} onClick={prevTestimonial} aria-label="Previous">
                <ChevronLeftIcon />
              </button>
              <div className={styles.testimonialCard} style={{ '--testimonial-color': currentTestimonial.color }}>
                <QuoteIcon />
                <div className={styles.testimonialStars}>
                  {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                </div>
                <p className={styles.testimonialContent}>"{currentTestimonial.content}"</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar} style={{ background: currentTestimonial.color }}>
                    {currentTestimonial.avatar}
                  </div>
                  <div>
                    <div className={styles.testimonialName}>{currentTestimonial.name}</div>
                    <div className={styles.testimonialRole}>{currentTestimonial.role}</div>
                  </div>
                </div>
              </div>
              <button className={styles.testimonialNav} onClick={nextTestimonial} aria-label="Next">
                <ChevronRightIcon />
              </button>
            </div>
            <div className={styles.testimonialDots}>
              {mockTestimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.testimonialDot} ${i === testimonialIndex ? styles.active : ''}`}
                  onClick={() => setTestimonialIndex(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            FAQ SECTION
        ============================================================ */}
        <section className={styles.sectionAlt} ref={faqRef}>
          <div className={styles.sectionContainer}>
            <div className={`${styles.sectionHeader} ${faqVisible ? styles.animateIn : ''}`}>
              <span className={styles.sectionTag}>FAQ</span>
              <h2 className={styles.sectionTitle}>Câu hỏi thường gặp</h2>
              <p className={styles.sectionSubtitle}>
                Tìm câu trả lời cho những câu hỏi phổ biến về Akademi.
              </p>
            </div>
            <div className={`${styles.faqSearchWrapper} ${faqVisible ? styles.animateIn : ''}`}>
              <SearchIcon />
              <input
                type="text"
                placeholder="Tìm kiếm câu hỏi..."
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                className={styles.faqSearchInput}
              />
            </div>
            <div className={styles.faqList}>
              {filteredFaqs.map((faq, i) => (
                <div
                  key={i}
                  className={`${styles.faqItem} ${openFaq === i ? styles.open : ''} ${faqVisible ? styles.animateIn : ''}`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <button className={styles.faqQuestion} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{faq.q}</span>
                    {openFaq === i ? <MinusIcon /> : <PlusIcon />}
                  </button>
                  <div className={styles.faqAnswer}>{faq.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            CTA SECTION
        ============================================================ */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaBg}>
            <div className={styles.ctaBg1} />
            <div className={styles.ctaBg2} />
          </div>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>Sẵn sàng tham gia Akademi?</h2>
            <p className={styles.ctaDesc}>
              Đăng ký ngay hôm nay để nhận tư vấn miễn phí từ đội ngũ chuyên gia của chúng tôi.
            </p>
            <div className={styles.ctaActions}>
              <Link to="/register" className={styles.ctaBtnPrimary}>
                Đăng ký ngay <ArrowRightIcon />
              </Link>
              <Link to="/contact" className={styles.ctaBtnSecondary}>
                Liên hệ tư vấn
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
            LIGHTBOX
        ============================================================ */}
        {lightboxOpen && (
          <div className={styles.lightbox} onClick={closeLightbox}>
            <button className={styles.lightboxClose} onClick={closeLightbox}><CloseIcon /></button>
            <button className={styles.lightboxPrev} onClick={(e) => { e.stopPropagation(); setLightboxIndex((p) => (p - 1 + mockGallery.length) % mockGallery.length); }}>
              <ChevronLeftIcon />
            </button>
            <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
              <img src={mockGallery[lightboxIndex].src} alt={mockGallery[lightboxIndex].title} className={styles.lightboxImg} />
              <div className={styles.lightboxCaption}>
                <span className={styles.lightboxTitle}>{mockGallery[lightboxIndex].title}</span>
                <span className={styles.lightboxCategory}>{mockGallery[lightboxIndex].category}</span>
              </div>
            </div>
            <button className={styles.lightboxNext} onClick={(e) => { e.stopPropagation(); setLightboxIndex((p) => (p + 1) % mockGallery.length); }}>
              <ChevronRightIcon />
            </button>
            <div className={styles.lightboxCounter}>{lightboxIndex + 1} / {mockGallery.length}</div>
          </div>
        )}
      </div>
  );
};

export default Home;
