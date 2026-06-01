import { useState, useRef, useEffect } from 'react';
import styles from './Tooltip.module.css';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

function Tooltip({
  children,
  content,
  position = 'top',
  delay = 200,
  className = '',
  wrapperClassName = '',
}) {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef(null);
  const tooltipRef = useRef(null);

  const showTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const positionClass = styles[`position${capitalize(position)}`];

  return (
    <div
      className={`${styles.tooltipWrapper} ${wrapperClassName}`}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      {children}
      {isVisible && content && (
        <div
          ref={tooltipRef}
          className={`${styles.tooltip} ${positionClass} ${className}`}
          role="tooltip"
        >
          <div className={styles.tooltipContent}>{content}</div>
          <div className={styles.tooltipArrow} />
        </div>
      )}
    </div>
  );
}

export default Tooltip;
