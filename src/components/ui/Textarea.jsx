import { forwardRef, useEffect, useRef, useState } from 'react';
import styles from './Textarea.module.css';

const Textarea = forwardRef(({
  label,
  placeholder,
  error,
  helper,
  disabled = false,
  required = false,
  autoHeight = false,
  charCount = false,
  maxLength,
  className = '',
  rows = 4,
  value = '',
  ...props
}, ref) => {
  const internalRef = useRef(null);
  const textareaRef = ref || internalRef;
  const [currentValue, setCurrentValue] = useState(value);

  useEffect(() => {
    if (autoHeight && textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currentValue, autoHeight, textareaRef]);

  const handleChange = (e) => {
    setCurrentValue(e.target.value);
    if (props.onChange) {
      props.onChange(e);
    }
  };

  const generateId = () => `textarea-${Math.random().toString(36).substr(2, 9)}`;
  const textareaId = props.id || generateId();
  const helperId = `${textareaId}-helper`;
  const errorId = `${textareaId}-error`;

  const wrapperClasses = [
    styles.textareaWrapper,
    error && styles.textareaError,
    disabled && styles.textareaDisabled,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      <div className={styles.textareaContainer}>
        <textarea
          ref={textareaRef}
          id={textareaId}
          className={styles.textarea}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          rows={rows}
          maxLength={maxLength}
          value={currentValue}
          onChange={handleChange}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : helper ? helperId : undefined}
          {...props}
        />
      </div>
      <div className={styles.footer}>
        {error ? (
          <span id={errorId} className={styles.error}>
            {error}
          </span>
        ) : helper ? (
          <span id={helperId} className={styles.helper}>
            {helper}
          </span>
        ) : (
          <span />
        )}
        {charCount && maxLength && (
          <span className={styles.charCount}>
            {currentValue.length}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;
