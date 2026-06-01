import { forwardRef, useState, useRef, useEffect } from 'react';
import styles from './Select.module.css';

const ChevronDown = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={styles.chevronIcon}
  >
    <path
      d="M4 6L8 10L12 6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Select = forwardRef(({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Select an option',
  error,
  helper,
  disabled = false,
  required = false,
  className = '',
  ...props
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef(null);
  const listRef = ref || useRef(null);

  const generateId = () => `select-${Math.random().toString(36).substr(2, 9)}`;
  const selectId = props.id || generateId();
  const listboxId = `${selectId}-listbox`;
  const helperId = `${selectId}-helper`;
  const errorId = `${selectId}-error`;

  const normalizedOptions = options.map(opt =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find(opt => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    if (disabled) return;
    if (onChange) {
      onChange(option.value);
    }
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  const handleKeyDown = (event) => {
    if (disabled) return;

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (isOpen && highlightedIndex >= 0) {
          handleSelect(normalizedOptions[highlightedIndex]);
        } else {
          setIsOpen(!isOpen);
        }
        break;
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setHighlightedIndex(prev =>
            prev < normalizedOptions.length - 1 ? prev + 1 : 0
          );
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setHighlightedIndex(prev =>
            prev > 0 ? prev - 1 : normalizedOptions.length - 1
          );
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
      case 'Tab':
        setIsOpen(false);
        break;
      default:
        break;
    }
  };

  const handleOptionMouseEnter = (index) => {
    setHighlightedIndex(index);
  };

  const wrapperClasses = [
    styles.selectWrapper,
    error && styles.selectError,
    disabled && styles.selectDisabled,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses} ref={containerRef}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      <div
        className={`${styles.selectContainer} ${isOpen ? styles.selectOpen : ''}`}
        onKeyDown={handleKeyDown}
      >
        <button
          type="button"
          id={selectId}
          className={styles.selectTrigger}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={label ? selectId : undefined}
          aria-describedby={error ? errorId : helper ? helperId : undefined}
          aria-invalid={!!error}
        >
          <span className={`${styles.selectValue} ${!selectedOption ? styles.placeholder : ''}`}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown />
        </button>
        {isOpen && (
          <ul
            ref={listRef}
            id={listboxId}
            className={styles.selectList}
            role="listbox"
            aria-activedescendant={
              highlightedIndex >= 0 ? `${selectId}-option-${highlightedIndex}` : undefined
            }
          >
            {normalizedOptions.length === 0 ? (
              <li className={styles.selectOptionEmpty}>No options available</li>
            ) : (
              normalizedOptions.map((option, index) => (
                <li
                  key={option.value}
                  id={`${selectId}-option-${index}`}
                  className={`${styles.selectOption} ${
                    option.value === value ? styles.selectOptionSelected : ''
                  } ${index === highlightedIndex ? styles.selectOptionHighlighted : ''}`}
                  onClick={() => handleSelect(option)}
                  onMouseEnter={() => handleOptionMouseEnter(index)}
                  role="option"
                  aria-selected={option.value === value}
                >
                  {option.label}
                </li>
              ))
            )}
          </ul>
        )}
      </div>
      {error ? (
        <span id={errorId} className={styles.error}>
          {error}
        </span>
      ) : helper ? (
        <span id={helperId} className={styles.helper}>
          {helper}
        </span>
      ) : null}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
