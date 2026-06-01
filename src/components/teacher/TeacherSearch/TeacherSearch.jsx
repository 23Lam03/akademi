import { useState, useEffect, useCallback } from 'react';
import styles from './TeacherSearch.module.css';

const TeacherSearch = ({ value, onChange }) => {
  const [localValue, setLocalValue] = useState(value || '');

  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  const debouncedSearch = useCallback(
    (searchValue) => {
      const timeoutId = setTimeout(() => {
        onChange?.(searchValue);
      }, 300);
      return () => clearTimeout(timeoutId);
    },
    [onChange]
  );

  const handleChange = (e) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    debouncedSearch(newValue);
  };

  const handleClear = () => {
    setLocalValue('');
    onChange?.('');
  };

  return (
    <div className={styles.searchContainer}>
      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Tìm kiếm theo tên, mã GV, email, SĐT, môn học..."
          value={localValue}
          onChange={handleChange}
        />
        {localValue && (
          <button
            className={styles.clearBtn}
            onClick={handleClear}
            type="button"
            aria-label="Xóa tìm kiếm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default TeacherSearch;
