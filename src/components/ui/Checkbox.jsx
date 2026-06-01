import { forwardRef, useImperativeHandle, useRef } from 'react';
import styles from './Checkbox.module.css';

const CheckIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={styles.checkIcon}
  >
    <path
      d="M2 6L5 9L10 3"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IndeterminateIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={styles.indeterminateIcon}
  >
    <path
      d="M2 6H10"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const Checkbox = forwardRef(({
  label,
  checked = false,
  indeterminate = false,
  onChange,
  disabled = false,
  value,
  name,
  id,
  className = '',
  ...props
}, ref) => {
  const internalRef = useRef(null);
  const inputRef = ref || internalRef;

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
  }));

  const generateId = () => `checkbox-${Math.random().toString(36).substr(2, 9)}`;
  const checkboxId = id || generateId();

  const handleChange = (e) => {
    if (disabled) return;
    if (onChange) {
      onChange(e);
    }
  };

  const wrapperClasses = [
    styles.checkboxWrapper,
    disabled && styles.checkboxDisabled,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconClasses = [
    styles.icon,
    checked && styles.checked,
    indeterminate && styles.indeterminate,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={wrapperClasses}>
      <input
        ref={inputRef}
        type="checkbox"
        id={checkboxId}
        name={name}
        value={value}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        className={styles.checkboxInput}
        {...props}
      />
      <span className={iconClasses} aria-hidden="true">
        {indeterminate ? <IndeterminateIcon /> : checked && <CheckIcon />}
      </span>
      {label && (
        <span className={styles.labelText}>
          {label}
        </span>
      )}
    </label>
  );
});

Checkbox.displayName = 'Checkbox';

export default Checkbox;
