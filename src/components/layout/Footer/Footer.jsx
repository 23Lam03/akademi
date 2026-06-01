import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="white"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const aboutLinks = [
    { path: '/about', label: 'Giới thiệu' },
    { path: '/teachers', label: 'Đội ngũ' },
    { path: '/programs', label: 'Chương trình học' },
    { path: '/news', label: 'Tin tức' },
    { path: '/events', label: 'Sự kiện' },
    { path: '/gallery', label: 'Thư viện ảnh' },
  ];

  const quickLinks = [
    { path: '/', label: 'Trang chủ' },
    { path: '/admissions', label: 'Tuyển sinh' },
    { path: '/faq', label: 'Câu hỏi thường gặp' },
    { path: '/contact', label: 'Liên hệ' },
  ];

  const programLinks = [
    { path: '/programs', label: 'Tiểu học' },
    { path: '/programs', label: 'Trung học cơ sở' },
    { path: '/programs', label: 'Trung học phổ thông' },
    { path: '/programs', label: 'Ngoại ngữ' },
    { path: '/programs', label: 'Tin học & Công nghệ' },
  ];

  const contactInfo = {
    address: '123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
    phone: '(028) 1234 5678',
    email: 'info@akademi.edu.vn',
    hotline: '1900 1234',
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Main Grid */}
        <div className={styles.grid}>
          {/* Column 1: About */}
          <div className={styles.column}>
            <Link to="/" className={styles.footerLogo}>
              <span className={styles.logoIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" fill="currentColor"/>
                  <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className={styles.logoText}>AKADEMI</span>
            </Link>
            <p className={styles.aboutText}>
              Akademi là nền tảng quản lý giáo dục hiện đại, nơi chắp cánh ước mơ và xây dựng tương lai cho thế hệ trẻ Việt Nam.
            </p>
            <div className={styles.socialLinks}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Youtube">
                <YoutubeIcon />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
              <a href="mailto:info@akademi.edu.vn" className={styles.socialLink} aria-label="Email">
                <MailIcon />
              </a>
            </div>
          </div>

          {/* Column 2: Giới thiệu */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Giới thiệu</h3>
            <ul className={styles.linkList}>
              {aboutLinks.map((link) => (
                <li key={link.path + link.label}>
                  <Link to={link.path} className={styles.footerLink}>
                    <ArrowRightIcon />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Liên kết nhanh */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Liên kết nhanh</h3>
            <ul className={styles.linkList}>
              {quickLinks.map((link) => (
                <li key={link.path + link.label}>
                  <Link to={link.path} className={styles.footerLink}>
                    <ArrowRightIcon />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Chương trình */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Chương trình</h3>
            <ul className={styles.linkList}>
              {programLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className={styles.footerLink}>
                    <ArrowRightIcon />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Liên hệ */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Liên hệ</h3>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}><MapPinIcon /></span>
                <span>{contactInfo.address}</span>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}><PhoneIcon /></span>
                <span>{contactInfo.phone}</span>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}><MailIcon /></span>
                <span>{contactInfo.email}</span>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}><PhoneIcon /></span>
                <span>Hotline: {contactInfo.hotline}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottom}>
          <div className={styles.bottomContent}>
            <p className={styles.copyright}>
              &copy; {currentYear} Akademi. Tất cả quyền được bảo lưu.
            </p>
            <div className={styles.bottomLinks}>
              <Link to="/privacy">Chính sách bảo mật</Link>
              <Link to="/terms">Điều khoản sử dụng</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
