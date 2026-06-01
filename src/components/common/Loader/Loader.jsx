import styles from './Loader.module.css';

const Loader = ({
  size = 'md',
  text = '',
  fullPage = false,
  className = '',
}) => {
  const classNames = [
    styles.loader,
    fullPage && styles.fullPage,
    className,
  ].filter(Boolean).join(' ');

  const spinnerClass = styles[`spinner${size.charAt(0).toUpperCase() + size.slice(1)}`] || styles.spinnerMd;

  return (
    <div className={classNames} role="status" aria-label="Đang tải...">
      <div className={`${styles.spinner} ${spinnerClass}`} />
      {text && <p className={styles.text}>{text}</p>}
      <span className="sr-only">{text || 'Đang tải...'}</span>
    </div>
  );
};

const PageLoader = ({ text = 'Đang tải...' }) => {
  return (
    <div className={styles.pageLoader}>
      <div className={styles.pageLoaderContent}>
        <div className={styles.logoSpinner}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="20" stroke="var(--color-primary)" strokeWidth="4" strokeLinecap="round" strokeDasharray="125.6" strokeDashoffset="94.2" />
            <path d="M24 4C24 4 24 24 44 24" stroke="var(--color-secondary)" strokeWidth="4" strokeLinecap="round" strokeDasharray="31.4" strokeDashoffset="0" />
          </svg>
        </div>
        <p className={styles.pageLoaderText}>{text}</p>
      </div>
    </div>
  );
};

Loader.Page = PageLoader;

export default Loader;
