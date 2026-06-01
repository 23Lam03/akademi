import styles from './Badge.module.css';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  removable = false,
  onRemove,
  icon: Icon,
  className = '',
  ...props
}) => {
  const variantClass = capitalize(variant === 'error' ? 'danger' : variant);
  const sizeClass = size !== 'md' ? capitalize(size) : '';

  const classNames = [
    styles.badge,
    styles[`badge${variantClass}`],
    sizeClass && styles[`badge${sizeClass}`],
    dot && styles.badgeDot,
    removable && styles.badgeRemovable,
    className,
  ].filter(Boolean).join(' ');

  return (
    <span className={classNames} {...props}>
      {Icon && <Icon size={size === 'sm' ? 10 : 12} className={styles.icon} aria-hidden="true" />}
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
      {removable && (
        <button
          className={styles.removeBtn}
          onClick={onRemove}
          aria-label="Xóa"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </span>
  );
};

export default Badge;
