import styles from './Card.module.css';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const Card = ({
  children,
  className = '',
  noPadding = false,
  hoverable = false,
  padding = 'md',
  ...props
}) => {
  const classNames = [
    styles.card,
    noPadding && styles.noPadding,
    hoverable && styles.hoverable,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
};

const CardHeader = ({
  title,
  subtitle,
  actions,
  icon: Icon,
  className = '',
}) => {
  const classNames = [
    styles.cardHeader,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classNames}>
      <div className={styles.headerLeft}>
        {Icon && (
          <div className={styles.headerIcon}>
            <Icon size={20} />
          </div>
        )}
        <div className={styles.headerText}>
          {title && <h3 className={styles.cardTitle}>{title}</h3>}
          {subtitle && <p className={styles.cardSubtitle}>{subtitle}</p>}
        </div>
      </div>
      {actions && <div className={styles.cardActions}>{actions}</div>}
    </div>
  );
};

const CardBody = ({ children, className = '', noPadding = false }) => {
  const classNames = [
    styles.cardBody,
    noPadding && styles.noPadding,
    className,
  ].filter(Boolean).join(' ');

  return <div className={classNames}>{children}</div>;
};

const CardFooter = ({ children, className = '', divided = true }) => {
  const classNames = [
    styles.cardFooter,
    divided && styles.divided,
    className,
  ].filter(Boolean).join(' ');

  return <div className={classNames}>{children}</div>;
};

const CardImage = ({ src, alt, className = '', height = 200 }) => {
  return (
    <div className={`${styles.cardImage} ${className}`} style={{ height }}>
      <img src={src} alt={alt} className={styles.cardImageInner} />
    </div>
  );
};

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
Card.Image = CardImage;

export default Card;
