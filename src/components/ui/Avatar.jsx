import { getInitials } from '../../utils/helpers';
import styles from './Avatar.module.css';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const Avatar = ({
  src,
  name = '',
  size = 'md',
  shape = 'circle',
  status,
  className = '',
  ...props
}) => {
  const classNames = [
    styles.avatar,
    styles[`avatar${capitalize(size)}`],
    styles[`avatar${capitalize(shape)}`],
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classNames} {...props}>
      {src ? (
        <img src={src} alt={name} className={styles.img} />
      ) : (
        <span className={styles.initials}>{getInitials(name)}</span>
      )}
      {status && (
        <span
          className={`${styles.status} ${styles[`status${capitalize(status)}`]}`}
          aria-label={`Trạng thái: ${status}`}
        />
      )}
    </div>
  );
};

const AvatarGroup = ({ children, max = 4, size = 'md', overlap = true }) => {
  const total = children.length;
  const visible = children.slice(0, max);
  const remaining = total - max;

  return (
    <div className={`${styles.group} ${overlap ? styles.overlap : ''}`}>
      {visible.map((child, idx) => (
        <div key={idx} className={`${styles.groupItem} ${styles[`avatar${capitalize(size)}`]}`}>
          {child}
        </div>
      ))}
      {remaining > 0 && (
        <div className={`${styles.groupItem} ${styles[`avatar${capitalize(size)}`]} ${styles.remaining}`}>
          +{remaining}
        </div>
      )}
    </div>
  );
};

Avatar.Group = AvatarGroup;

export default Avatar;
