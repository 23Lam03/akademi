import styles from './EmptyState.module.css';

const EmptyState = ({
  icon: Icon,
  title = 'Không có dữ liệu',
  description,
  action,
  onAction,
  variant = 'default',
  className = '',
}) => {
  return (
    <div className={`${styles.emptyState} ${styles[variant]} ${className}`}>
      {Icon && (
        <div className={styles.iconWrapper}>
          <Icon size={48} />
        </div>
      )}
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {action && onAction && (
        <button className={styles.actionBtn} onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
