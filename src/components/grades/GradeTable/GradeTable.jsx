import { useState, useMemo } from 'react';
import styles from './GradeTable.module.css';

// Icons
const ChevronUpIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="18 15 12 9 6 15"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const EmptyIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const GradeTable = ({
  grades = [],
  students = [],
  classes = [],
  subjects = [],
  onView,
  onEdit,
  onDelete,
  loading = false,
  pagination = null,
}) => {
  const [selectedGrades, setSelectedGrades] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Get student info by ID
  const getStudentInfo = (studentId) => {
    return students.find(s => s.id === studentId) || {};
  };

  // Get class info by ID
  const getClassInfo = (classId) => {
    return classes.find(c => c.id === classId) || {};
  };

  // Get subject info by ID
  const getSubjectInfo = (subjectId) => {
    return subjects.find(s => s.id === subjectId) || {};
  };

  // Sort grades
  const sortedGrades = useMemo(() => {
    if (!sortConfig.key) return grades;

    return [...grades].sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [grades, sortConfig]);

  // Handle sort
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  // Handle select all
  const handleSelectAll = () => {
    if (selectedGrades.length === sortedGrades.length) {
      setSelectedGrades([]);
    } else {
      setSelectedGrades(sortedGrades.map(g => g.id));
    }
  };

  // Handle select row
  const handleSelectRow = (id) => {
    setSelectedGrades(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Get grade badge color
  const getGradeBadgeClass = (letterGrade) => {
    switch (letterGrade) {
      case 'A': return styles.gradeA;
      case 'B': return styles.gradeB;
      case 'C': return styles.gradeC;
      case 'D': return styles.gradeD;
      case 'F': return styles.gradeF;
      default: return '';
    }
  };

  // Get letter grade label
  const getGradeLabel = (letterGrade) => {
    switch (letterGrade) {
      case 'A': return 'Xuất sắc';
      case 'B': return 'Giỏi';
      case 'C': return 'Khá';
      case 'D': return 'Trung bình';
      case 'F': return 'Yếu';
      default: return letterGrade;
    }
  };

  // Render sort icon
  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === 'asc' ? <ChevronUpIcon /> : <ChevronDownIcon />;
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeleton}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={styles.skeletonRow}>
              <div className={styles.skeletonCell} style={{ width: '40px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
              <div className={styles.skeletonCell} style={{ width: '180px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
              <div className={styles.skeletonCell} style={{ width: '60px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Empty state
  if (!loading && grades.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <EmptyIcon />
          <h3>Không có dữ liệu điểm</h3>
          <p>Hãy thêm điểm cho học sinh hoặc điều chỉnh bộ lọc</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.checkboxCell}>
                <input
                  type="checkbox"
                  checked={selectedGrades.length === sortedGrades.length && sortedGrades.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('studentCode')}>
                Mã HS {renderSortIcon('studentCode')}
              </th>
              <th className={`${styles.sortable} ${styles.nameCell}`} onClick={() => handleSort('studentName')}>
                Họ tên {renderSortIcon('studentName')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('className')}>
                Lớp {renderSortIcon('className')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('subjectName')}>
                Môn {renderSortIcon('subjectName')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('averageScore')}>
                Điểm TB {renderSortIcon('averageScore')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('letterGrade')}>
                Xếp loại {renderSortIcon('letterGrade')}
              </th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {sortedGrades.map((grade) => (
              <tr
                key={grade.id}
                className={`${selectedGrades.includes(grade.id) ? styles.selectedRow : ''}`}
                onClick={() => onView?.(grade)}
              >
                <td className={styles.checkboxCell} onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selectedGrades.includes(grade.id)}
                    onChange={() => handleSelectRow(grade.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td className={styles.codeCell}>{grade.studentCode || grade.studentId}</td>
                <td className={styles.nameCell}>{grade.studentName}</td>
                <td>
                  <span className={styles.classBadge}>{grade.className}</span>
                </td>
                <td>{grade.subjectName}</td>
                <td className={styles.scoreCell}>
                  <span className={styles.score}>{grade.averageScore?.toFixed(1)}</span>
                </td>
                <td>
                  <span className={`${styles.gradeBadge} ${getGradeBadgeClass(grade.letterGrade)}`}>
                    {grade.letterGrade} - {getGradeLabel(grade.letterGrade)}
                  </span>
                </td>
                <td className={styles.actionsCell} onClick={(e) => e.stopPropagation()}>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onView?.(grade)}
                    title="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onEdit?.(grade)}
                    title="Chỉnh sửa"
                  >
                    <EditIcon />
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete?.(grade)}
                    title="Xóa"
                  >
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className={styles.pagination}>
          <span className={styles.paginationInfo}>
            Hiển thị {sortedGrades.length} / {pagination.total || grades.length} bản ghi
          </span>
        </div>
      )}
    </div>
  );
};

export default GradeTable;
