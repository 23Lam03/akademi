import { useState, useEffect, useCallback } from 'react';
import styles from './ScheduleSearch.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M12 12L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ClearIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ScheduleSearch = ({ value = '', onChange }) => {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange?.(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue, onChange]);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleClear = useCallback(() => {
    setInputValue('');
    onChange?.('');
  }, [onChange]);

  const handleChange = useCallback((e) => {
    setInputValue(e.target.value);
  }, []);

  return (
    <div className={styles.searchWrapper}>
      <div className={styles.searchIcon}>
        <SearchIcon />
      </div>
      <input
        type="text"
        className={styles.searchInput}
        placeholder="Tìm kiếm theo lớp, môn, giáo viên, phòng..."
        value={inputValue}
        onChange={handleChange}
      />
      {inputValue && (
        <button 
          className={styles.clearBtn} 
          onClick={handleClear}
          aria-label="Xóa tìm kiếm"
        >
          <ClearIcon />
        </button>
      )}
    </div>
  );
};

export default ScheduleSearch;
