import { useState, useEffect, useCallback } from 'react';
import { useDebounce } from '../../../hooks';
import styles from './SearchBar.module.css';

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ClearIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const SearchBar = ({
  value,
  onChange,
  placeholder = 'Tìm kiếm...',
  onClear,
  onSearch,
  className = '',
  debounce = 300,
  disabled = false,
}) => {
  const [inputValue, setInputValue] = useState(value || '');
  const [isFocused, setIsFocused] = useState(false);

  const debouncedValue = useDebounce(inputValue, debounce);

  useEffect(() => {
    if (onChange && debouncedValue !== value) {
      onChange(debouncedValue);
    }
  }, [debouncedValue, onChange, value]);

  useEffect(() => {
    setInputValue(value || '');
  }, [value]);

  const handleChange = useCallback((event) => {
    const newValue = event.target.value;
    setInputValue(newValue);
  }, []);

  const handleClear = useCallback(() => {
    setInputValue('');
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange('');
    }
  }, [onClear, onChange]);

  const handleKeyDown = useCallback((event) => {
    if (event.key === 'Enter' && onSearch) {
      onSearch(inputValue);
    }
  }, [inputValue, onSearch]);

  const hasValue = inputValue.length > 0;

  const containerClasses = [
    styles.container,
    isFocused && styles.focused,
    disabled && styles.disabled,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={containerClasses}>
      <span className={styles.searchIcon}>
        <SearchIcon />
      </span>

      <input
        type="text"
        className={styles.input}
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        disabled={disabled}
        aria-label="Search"
      />

      {hasValue && (
        <button
          type="button"
          className={styles.clearButton}
          onClick={handleClear}
          aria-label="Clear search"
          tabIndex={0}
        >
          <ClearIcon />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
