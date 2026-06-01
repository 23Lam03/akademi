import { useState, useEffect } from 'react';
import styles from './SubjectSearch.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const ClearIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const SubjectSearch = ({ value, onChange }) => {
  const [localValue, setLocalValue] = useState(value || '');
  const [debouncedValue, setDebouncedValue] = useState(value || '');

  useEffect(() => {
    setLocalValue(value || '');
    setDebouncedValue(value || '');
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== debouncedValue) {
        setDebouncedValue(localValue);
        onChange(localValue);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [localValue, debouncedValue, onChange]);

  const handleClear = () => {
    setLocalValue('');
    setDebouncedValue('');
    onChange('');
  };

  return (
    <div className={styles.searchWrapper}>
      <span className={styles.searchIcon}>
        <SearchIcon />
      </span>
      <input
        type="text"
        className={styles.searchInput}
        placeholder="Tìm kiếm theo mã môn, tên môn..."
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
      />
      {localValue && (
        <button
          type="button"
          className={styles.clearBtn}
          onClick={handleClear}
          title="Xóa tìm kiếm"
        >
          <ClearIcon />
        </button>
      )}
    </div>
  );
};

export default SubjectSearch;
