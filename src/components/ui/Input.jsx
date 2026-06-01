import { forwardRef } from 'react';
import styles from './Input.module.css';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const Input = forwardRef(({
  label,
  error,
  helper,
  icon: Icon,
  suffix,
  prefix,
  type = 'text',
  className = '',
  wrapperClassName = '',
  id,
  disabled = false,
  required = false,
  maxLength,
  showCount = false,
  value,
  onChange,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const charCount = typeof value === 'string' ? value.length : 0;

  const wrapperClasses = [
    styles.wrapper,
    wrapperClassName,
  ].filter(Boolean).join(' ');

  const containerClasses = [
    styles.container,
    Icon && styles.hasIcon,
    prefix && styles.hasPrefix,
    suffix && styles.hasSuffix,
    error && styles.hasError,
    disabled && styles.disabled,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={wrapperClasses}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required} aria-hidden="true"> *</span>}
        </label>
      )}
      <div className={containerClasses}>
        {prefix && <span className={styles.prefix}>{prefix}</span>}
        {Icon && (
          <span className={styles.iconWrapper} aria-hidden="true">
            <Icon size={18} />
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          type={type}
          className={styles.input}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          value={value}
          onChange={onChange}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : helper ? helperId : undefined}
          aria-required={required}
          {...props}
        />
        {suffix && <span className={styles.suffix}>{suffix}</span>}
        {type === 'password' && (
          <button
            type="button"
            className={styles.passwordToggle}
            onClick={() => {
              const input = document.getElementById(inputId);
              if (input) {
                input.type = input.type === 'password' ? 'text' : 'password';
              }
            }}
            tabIndex={-1}
            aria-label="Toggle password visibility"
          >
            {type === 'password' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            )}
          </button>
        )}
      </div>
      <div className={styles.footer}>
        {error ? (
          <span id={errorId} className={styles.error} role="alert">
            {error}
          </span>
        ) : helper ? (
          <span id={helperId} className={styles.helper}>{helper}</span>
        ) : (
          <span />
        )}
        {showCount && maxLength && (
          <span className={`${styles.count} ${charCount >= maxLength ? styles.countMax : ''}`}>
            {charCount}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
