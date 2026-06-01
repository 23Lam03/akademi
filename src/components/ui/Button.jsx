import styles from './Button.module.css';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  fullWidth = false,
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className = '',
  onClick,
  ...props
}) => {
  const variantClass = capitalize(variant);
  const sizeClass = size !== 'md' ? capitalize(size) : '';

  const classNames = [
    styles.button,
    styles[`button${variantClass}`],
    sizeClass && styles[`button${sizeClass}`],
    fullWidth && styles.buttonFull,
    Icon && !children && styles.buttonIcon,
    loading && styles.buttonLoading,
    disabled && styles.buttonDisabled,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconSize = size === 'sm' ? 14 : size === 'lg' ? 20 : 16;

  const renderIcon = (IconComponent) => {
    if (!IconComponent) return null;
    return <IconComponent size={iconSize} className={styles.icon} aria-hidden="true" />;
  };

  return (
    <button
      type={type}
      className={classNames}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
      {...props}
    >
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      {(Icon || leftIcon) && iconPosition === 'left' && renderIcon(Icon || leftIcon)}
      {children}
      {rightIcon && iconPosition === 'right' && !loading && renderIcon(rightIcon)}
    </button>
  );
};

export default Button;
