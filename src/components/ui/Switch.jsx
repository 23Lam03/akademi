import { useId } from 'react';
import styles from './Switch.module.css';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const Switch = ({
  checked = false,
  onChange,
  disabled = false,
  label,
  id,
  className = '',
  size = 'md',
}) => {
  const generatedId = useId();
  const switchId = id || generatedId;
  const labelId = `${switchId}-label`;

  const wrapperClasses = [
    styles.switchWrapper,
    className,
  ].filter(Boolean).join(' ');

  const switchClasses = [
    styles.switch,
    disabled && styles.switchDisabled,
    styles[`switch${capitalize(size)}`],
  ].filter(Boolean).join(' ');

  const handleKeyDown = (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      if (!disabled && onChange) {
        onChange(!checked);
      }
    }
  };

  const handleChange = () => {
    if (!disabled && onChange) {
      onChange(!checked);
    }
  };

  return (
    <div className={wrapperClasses}>
      <label
        htmlFor={switchId}
        className={switchClasses}
        onKeyDown={handleKeyDown}
      >
        <input
          type="checkbox"
          id={switchId}
          className={styles.input}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          role="switch"
          aria-checked={checked}
          aria-labelledby={label ? labelId : undefined}
        />
        <span
          className={`${styles.track} ${checked ? styles.trackChecked : ''}`}
          aria-hidden="true"
        >
          <span className={styles.thumb} />
        </span>
        {label && (
          <span id={labelId} className={styles.label}>
            {label}
          </span>
        )}
      </label>
    </div>
  );
};

export default Switch;
