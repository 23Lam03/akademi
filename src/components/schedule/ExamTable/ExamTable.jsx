import { useState, useMemo } from 'react';
import styles from './ExamTable.module.css';

const ChevronIcon = ({ direction, active }) => (
  <svg 
    width="16" 
    height="16" 
    viewBox="0 0 16 16" 
    fill="none"
    className={`${styles.sortIcon} ${active ? styles.sortIconActive : ''}`}
  >
    {direction === 'asc' ? (
      <path d="M8 4L12 8L8 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    ) : (
      <path d="M8 12L4 8L8 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    )}
  </svg>
);

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M9 4.5C5.5 4.5 2.5 9 1.5 9C2.5 9 5.5 13.5 9 13.5C12.5 13.5 15.5 9 16.5 9C15.5 9 12.5 4.5 9 4.5Z" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="9" cy="9" r="2" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M12.5 2.5L15.5 5.5L6 15H3V12L12.5 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M11 4L14 7" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M3 5H15M6 5V3C6 2.5 6.5 2 7 2H11C11.5 2 12 2.5 12 3V5M7 8V13M11 8V13M4 5L5 15C5 15.5 5.5 16 6 16H12C12.5 16 13 15.5 13 15L14 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const StatusBadge = ({ status }) => {
  const configs = {
    scheduled: { label: 'Đã lên lịch', className: styles.statusScheduled },
    completed: { label: 'Hoàn thành', className: styles.statusCompleted },
    cancelled: { label: 'Đã hủy', className: styles.statusCancelled },
  };
  const config = configs[status] || configs.scheduled;
  return <span className={`${styles.statusBadge} ${config.className}`}>{config.label}</span>;
};

const LoadingSkeleton = () => (
  <tbody>
    {[...Array(5)].map((_, idx) => (
      <tr key={idx} className={styles.skeletonRow}>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
      </tr>
    ))}
  </tbody>
);

const EmptyState = () => (
  <tbody>
    <tr>
      <td colSpan="9" className={styles.emptyState}>
        <div className={styles.emptyContent}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="8" y="12" width="48" height="40" rx="4" stroke="currentColor" strokeWidth="2"/>
            <path d="M8 22H56" stroke="currentColor" strokeWidth="2"/>
            <path d="M20 8V16M44 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M32 32V40M28 36H36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p>Không có kỳ thi nào được tìm thấy</p>
        </div>
      </td>
    </tr>
  </tbody>
);

const ExamTable = ({
  exams = [],
  subjects = [],
  classes = [],
  teachers = [],
  rooms = [],
  onView,
  onEdit,
  onDelete,
  isLoading = false,
}) => {
  const [sortConfig, setSortConfig] = useState({ key: 'examDate', direction: 'asc' });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const sortedExams = useMemo(() => {
    if (!exams.length) return [];
    return [...exams].sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (sortConfig.key === 'examDate') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [exams, sortConfig]);

  const getSubjectName = (subjectId) => {
    const subject = subjects.find((s) => s.id === subjectId);
    return subject?.subjectName || subjectId;
  };

  const getClassName = (classId) => {
    const cls = classes.find((c) => c.id === classId);
    return cls?.className || classId;
  };

  const getTeacherName = (teacherId) => {
    const teacher = teachers.find((t) => t.id === teacherId);
    return teacher?.fullName || teacherId;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.sortable} onClick={() => handleSort('examCode')}>
              <span>Mã kỳ thi</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'examCode'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('subjectId')}>
              <span>Môn học</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'subjectId'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('classId')}>
              <span>Lớp</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'classId'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('examDate')}>
              <span>Ngày thi</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'examDate'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('startTime')}>
              <span>Giờ</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'startTime'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('room')}>
              <span>Phòng</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'room'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('supervisor')}>
              <span>Giám thị</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'supervisor'} />
            </th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        {isLoading ? (
          <LoadingSkeleton />
        ) : exams.length === 0 ? (
          <EmptyState />
        ) : (
          <tbody>
            {sortedExams.map((exam) => (
              <tr key={exam.id} className={styles.row}>
                <td className={styles.codeCell}>{exam.examCode}</td>
                <td>{getSubjectName(exam.subjectId)}</td>
                <td>{getClassName(exam.classId)}</td>
                <td>{formatDate(exam.examDate)}</td>
                <td>{exam.startTime} - {exam.endTime}</td>
                <td>{exam.room}</td>
                <td>{getTeacherName(exam.supervisor)}</td>
                <td>
                  <StatusBadge status={exam.status || 'scheduled'} />
                </td>
                <td className={styles.actionsCell}>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onView?.(exam)}
                    aria-label="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onEdit?.(exam)}
                    aria-label="Sửa"
                  >
                    <EditIcon />
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete?.(exam)}
                    aria-label="Xóa"
                  >
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
};

export default ExamTable;
