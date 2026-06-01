import { useEffect, useRef } from 'react';
import styles from './TeacherSearchResult.module.css';

const TeacherSearchResult = ({ results = [], onSelect, isOpen, onClose }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onClose?.();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const getInitialsColor = (name) => {
    const colors = [
      '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
      '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const handleSelect = (teacher) => {
    onSelect?.(teacher);
    onClose?.();
  };

  const handleKeyDown = (e, teacher) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelect(teacher);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.header}>
        <span className={styles.resultCount}>
          Tìm thấy {results.length} kết quả
        </span>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Đóng">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div className={styles.content}>
        {results.length > 0 ? (
          <ul className={styles.resultsList}>
            {results.map((teacher) => (
              <li
                key={teacher.id}
                className={styles.resultItem}
                onClick={() => handleSelect(teacher)}
                onKeyDown={(e) => handleKeyDown(e, teacher)}
                tabIndex={0}
                role="option"
              >
                <div
                  className={styles.avatar}
                  style={{ backgroundColor: getInitialsColor(teacher.fullName) }}
                >
                  {teacher.avatar ? (
                    <img src={teacher.avatar} alt={teacher.fullName} />
                  ) : (
                    <span className={styles.avatarInitials}>
                      {teacher.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <div className={styles.teacherInfo}>
                  <span className={styles.teacherName}>{teacher.fullName}</span>
                  <span className={styles.teacherCode}>{teacher.teacherCode}</span>
                </div>
                <div className={styles.teacherSubject}>
                  <span className={styles.subjectBadge}>{teacher.subjectName}</span>
                </div>
                <div className={styles.arrow}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.emptyState}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <p>Không tìm thấy kết quả</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherSearchResult;
