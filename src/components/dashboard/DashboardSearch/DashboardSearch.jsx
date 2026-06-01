import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDebounce } from '../../../hooks';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockTeachers } from '../../../data/mock/mockTeachers';
import { mockClasses } from '../../../data/mock/mockClasses';
import { mockSubjects } from '../../../data/mock/mockSubjects';
import styles from './DashboardSearch.module.css';

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const StudentIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3 14C3 11.7909 5.23858 10 8 10C10.7614 10 13 11.7909 13 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const TeacherIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="4" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M2 14C2 11.7909 4.68629 10 8 10C11.3137 10 14 11.7909 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M11 3L13 5M13 3L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ClassIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="3" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M5 14H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M8 12V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M5 7L8 5L11 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SubjectIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 2L14 5V11L8 14L2 11V5L8 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M8 2V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M2 5L14 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M14 5L2 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.5 3.5L9.5 7L5.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DashboardSearch = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const debouncedQuery = useDebounce(query, 300);

  const searchResults = useMemo(() => {
    if (!debouncedQuery || debouncedQuery.length < 2) {
      return { students: [], teachers: [], classes: [], subjects: [] };
    }

    const searchTerm = debouncedQuery.toLowerCase();

    const students = mockStudents
      .filter(s =>
        s.fullName.toLowerCase().includes(searchTerm) ||
        s.studentCode?.toLowerCase().includes(searchTerm)
      )
      .slice(0, 3)
      .map(s => ({ ...s, type: 'student' }));

    const teachers = mockTeachers
      .filter(t =>
        t.fullName.toLowerCase().includes(searchTerm) ||
        t.teacherCode?.toLowerCase().includes(searchTerm)
      )
      .slice(0, 3)
      .map(t => ({ ...t, type: 'teacher' }));

    const classes = mockClasses
      .filter(c =>
        (c.className || c.classCode || '').toLowerCase().includes(searchTerm)
      )
      .slice(0, 3)
      .map(c => ({ ...c, type: 'class' }));

    const subjects = mockSubjects
      .filter(s =>
        s.subjectName.toLowerCase().includes(searchTerm) ||
        s.subjectCode?.toLowerCase().includes(searchTerm)
      )
      .slice(0, 3)
      .map(s => ({ ...s, type: 'subject' }));

    return { students, teachers, classes, subjects };
  }, [debouncedQuery]);

  const hasResults = Object.values(searchResults).some(arr => arr.length > 0);
  const totalResults = Object.values(searchResults).reduce((sum, arr) => sum + arr.length, 0);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (!isOpen || !hasResults) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, totalResults - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault();
      const allResults = [
        ...searchResults.students,
        ...searchResults.teachers,
        ...searchResults.classes,
        ...searchResults.subjects
      ];
      handleResultClick(allResults[selectedIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  }, [isOpen, hasResults, selectedIndex, searchResults, totalResults]);

  const handleResultClick = useCallback((result) => {
    const routes = {
      student: '/admin/students',
      teacher: '/admin/teachers',
      class: '/admin/classes',
      subject: '/admin/subjects'
    };
    navigate(routes[result.type]);
    setIsOpen(false);
    setQuery('');
  }, [navigate]);

  const handleFocus = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleClear = useCallback(() => {
    setQuery('');
    setSelectedIndex(-1);
    inputRef.current?.focus();
  }, []);

  const getResultLabel = (result) => {
    switch (result.type) {
      case 'student':
        return result.fullName;
      case 'teacher':
        return result.fullName;
      case 'class':
        return result.className || result.classCode;
      case 'subject':
        return result.subjectName;
      default:
        return '';
    }
  };

  const getResultSubLabel = (result) => {
    switch (result.type) {
      case 'student':
        return result.studentCode || result.className;
      case 'teacher':
        return result.subjectName || result.teacherCode;
      case 'class':
        return `Khối ${result.grade}`;
      case 'subject':
        return result.subjectCode;
      default:
        return '';
    }
  };

  const getResultIcon = (type) => {
    switch (type) {
      case 'student':
        return <StudentIcon />;
      case 'teacher':
        return <TeacherIcon />;
      case 'class':
        return <ClassIcon />;
      case 'subject':
        return <SubjectIcon />;
      default:
        return null;
    }
  };

  const categories = [
    { key: 'students', label: 'Học sinh', results: searchResults.students },
    { key: 'teachers', label: 'Giáo viên', results: searchResults.teachers },
    { key: 'classes', label: 'Lớp học', results: searchResults.classes },
    { key: 'subjects', label: 'Môn học', results: searchResults.subjects },
  ];

  let currentIndex = 0;

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>
          <SearchIcon />
        </span>
        <input
          ref={inputRef}
          type="text"
          className={styles.input}
          placeholder="Tìm kiếm học sinh, giáo viên, lớp học..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
        />
        {query && (
          <button className={styles.clearButton} onClick={handleClear} aria-label="Xóa">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>

      {isOpen && query.length >= 2 && (
        <div className={styles.dropdown}>
          {!hasResults ? (
            <div className={styles.emptyState}>
              <p>Không tìm thấy kết quả cho "{query}"</p>
            </div>
          ) : (
            <>
              {categories.map(category => {
                if (category.results.length === 0) return null;
                return (
                  <div key={category.key} className={styles.category}>
                    <div className={styles.categoryHeader}>
                      <span className={styles.categoryLabel}>{category.label}</span>
                      <span className={styles.categoryCount}>{category.results.length}</span>
                    </div>
                    {category.results.map(result => {
                      const index = currentIndex++;
                      return (
                        <button
                          key={result.id}
                          className={`${styles.resultItem} ${selectedIndex === index ? styles.selected : ''}`}
                          onClick={() => handleResultClick(result)}
                          onMouseEnter={() => setSelectedIndex(index)}
                        >
                          <span className={styles.resultIcon}>
                            {getResultIcon(result.type)}
                          </span>
                          <div className={styles.resultContent}>
                            <span className={styles.resultLabel}>{getResultLabel(result)}</span>
                            <span className={styles.resultSubLabel}>{getResultSubLabel(result)}</span>
                          </div>
                          <span className={styles.resultArrow}>
                            <ChevronRightIcon />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default DashboardSearch;
