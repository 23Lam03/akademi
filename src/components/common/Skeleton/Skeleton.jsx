import styles from './Skeleton.module.css';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

/**
 * Base Skeleton component
 */
function Skeleton({
  width,
  height,
  borderRadius,
  className = '',
  variant = 'rectangular',
}) {
  const variantClass = styles[`skeleton${capitalize(variant)}`];

  const style = {
    ...(width && { width: typeof width === 'number' ? `${width}px` : width }),
    ...(height && { height: typeof height === 'number' ? `${height}px` : height }),
    ...(borderRadius && {
      borderRadius: typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius,
    }),
  };

  return (
    <div
      className={`${styles.skeleton} ${variantClass} ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
}

/**
 * SkeletonText - Configurable text lines
 */
function SkeletonText({
  lines = 3,
  width = '100%',
  lastLineWidth = '60%',
  height = '16px',
  className = '',
}) {
  return (
    <div className={`${styles.textWrapper} ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={styles.skeletonLine}
          style={{
            width: index === lines - 1 ? lastLineWidth : width,
            height,
          }}
        />
      ))}
    </div>
  );
}

/**
 * SkeletonAvatar - Configurable size avatar
 */
function SkeletonAvatar({
  size = 'md',
  className = '',
}) {
  const sizeClass = styles[`avatar${capitalize(size)}`];

  return (
    <div className={`${styles.avatarWrapper} ${className}`}>
      <div className={`${styles.skeleton} ${styles.skeletonCircle} ${sizeClass}`} />
    </div>
  );
}

/**
 * SkeletonCard - Card with avatar, title, and text
 */
function SkeletonCard({
  avatarSize = 'md',
  titleWidth = '60%',
  textLines = 3,
  className = '',
}) {
  return (
    <div className={`${styles.cardWrapper} ${className}`}>
      <div className={styles.cardHeader}>
        <SkeletonAvatar size={avatarSize} />
        <div className={styles.cardTitleWrapper}>
          <Skeleton width={titleWidth} height="16px" />
        </div>
      </div>
      <SkeletonText lines={textLines} height="14px" className={styles.cardText} />
    </div>
  );
}

/**
 * SkeletonTable - Table with configurable rows and columns
 */
function SkeletonTable({
  rows = 5,
  columns = 4,
  columnWidths,
  rowHeight = '48px',
  className = '',
}) {
  const defaultColumnWidth = `${100 / columns}%`;

  return (
    <div className={`${styles.tableWrapper} ${className}`}>
      <div className={styles.tableHeader}>
        {Array.from({ length: columns }).map((_, colIndex) => (
          <div
            key={colIndex}
            className={styles.tableHeaderCell}
            style={{
              width: columnWidths?.[colIndex] || defaultColumnWidth,
            }}
          >
            <Skeleton height="14px" />
          </div>
        ))}
      </div>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className={styles.tableRow}
          style={{ height: rowHeight }}
        >
          {Array.from({ length: columns }).map((_, colIndex) => (
            <div
              key={colIndex}
              className={styles.tableCell}
              style={{
                width: columnWidths?.[colIndex] || defaultColumnWidth,
              }}
            >
              <Skeleton height="14px" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * SkeletonButton - Button skeleton
 */
function SkeletonButton({
  width = '120px',
  height = '40px',
  className = '',
}) {
  return (
    <Skeleton
      width={width}
      height={height}
      borderRadius="var(--border-radius-md)"
      className={className}
    />
  );
}

/**
 * SkeletonImage - Image placeholder
 */
function SkeletonImage({
  width = '100%',
  height = '200px',
  className = '',
}) {
  return (
    <Skeleton
      width={width}
      height={height}
      borderRadius="var(--border-radius-md)"
      className={className}
    />
  );
}

Skeleton.Text = SkeletonText;
Skeleton.Avatar = SkeletonAvatar;
Skeleton.Card = SkeletonCard;
Skeleton.Table = SkeletonTable;
Skeleton.Button = SkeletonButton;
Skeleton.Image = SkeletonImage;

export default Skeleton;
export { SkeletonText, SkeletonAvatar, SkeletonCard, SkeletonTable, SkeletonButton, SkeletonImage };
