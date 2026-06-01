import { Chart } from 'react-chartjs-2';
import styles from './ChartCard.module.css';

const ChartCard = ({
  title,
  subtitle,
  children,
  actions,
  className = '',
  loading = false,
}) => {
  const cardClasses = [styles.card, className].filter(Boolean).join(' ');

  if (loading) {
    return (
      <div className={cardClasses} aria-busy="true" aria-label="Đang tải biểu đồ">
        <div className={styles.skeletonHeader}>
          <div className={`${styles.skeleton} ${styles.skeletonHeader}`} />
        </div>
        <div className={`${styles.skeleton} ${styles.skeletonBody}`} />
      </div>
    );
  }

  return (
    <div className={cardClasses}>
      {(title || actions) && (
        <header className={styles.header}>
          <div className={styles.titleSection}>
            {title && <h3 className={styles.title}>{title}</h3>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {actions && <div className={styles.actions}>{actions}</div>}
        </header>
      )}
      <div className={styles.body}>
        <div className={styles.chartContainer}>
          <div className={styles.chartWrapper}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartCard;
