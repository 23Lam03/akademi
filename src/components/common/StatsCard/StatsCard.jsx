import { useEffect, useState } from 'react';
import styles from './StatsCard.module.css';

const ArrowUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 12V4M8 4L4 8M8 4L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ArrowDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 4V12M8 12L12 8M8 12L4 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TrendingUpIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 10L5.5 6.5L8 9L12 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TrendingDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 4L5.5 7.5L8 5L12 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const AnimatedNumber = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const numericValue = typeof value === 'number' ? value : parseFloat(value) || 0;
    const duration = 1000;
    const startTime = Date.now();
    const startValue = displayValue;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = startValue + (numericValue - startValue) * easeOutQuart;
      
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return <span>{Math.round(displayValue).toLocaleString()}</span>;
};

const StatsCard = ({
  title,
  value,
  icon,
  trend = null,
  trendLabel = '',
  color = 'primary',
  className = '',
}) => {
  const isPositiveTrend = trend !== null && trend > 0;
  const isNegativeTrend = trend !== null && trend < 0;
  const hasTrend = trend !== null;

  const formatTrendValue = (val) => {
    const absValue = Math.abs(val);
    return `${absValue}%`;
  };

  const cardClasses = [
    styles.card,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cardClasses}>
      <div className={styles.header}>
        <div className={`${styles.iconWrapper} ${styles[color]}`}>
          {icon && typeof icon === 'function' ? icon() : icon}
        </div>
        {hasTrend && (
          <div
            className={`${styles.trend} ${isPositiveTrend ? styles.trendUp : ''} ${isNegativeTrend ? styles.trendDown : ''}`}
          >
            <span className={styles.trendIcon}>
              {isPositiveTrend ? <TrendingUpIcon /> : <TrendingDownIcon />}
            </span>
            <span className={styles.trendValue}>
              {isPositiveTrend ? '+' : '-'}
              {formatTrendValue(trend)}
            </span>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.value}>
          <AnimatedNumber value={value} />
        </p>
        {trendLabel && (
          <p className={styles.trendLabel}>{trendLabel}</p>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
