import { useMemo } from 'react';
import Badge from '../../ui/Badge';
import styles from './TeacherAssignmentCard.module.css';

const TeacherAssignmentCard = ({ assignments = [], teacher, classes = [], subjects = [] }) => {
  const stats = useMemo(() => {
    const totalClasses = assignments.length;
    const totalPeriods = assignments.reduce((sum, a) => sum + (a.periodsPerWeek || 0), 0);
    const homeroomCount = assignments.filter(a => a.isHomeroom).length;
    return { totalClasses, totalPeriods, homeroomCount };
  }, [assignments]);

  const groupedAssignments = useMemo(() => {
    const grouped = {};
    assignments.forEach(assignment => {
      const year = assignment.academicYear || '2025-2026';
      if (!grouped[year]) {
        grouped[year] = [];
      }
      grouped[year].push(assignment);
    });
    return grouped;
  }, [assignments]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge variant="success" size="sm" dot>Đang dạy</Badge>;
      case 'pending':
        return <Badge variant="warning" size="sm" dot>Chờ duyệt</Badge>;
      case 'completed':
        return <Badge variant="info" size="sm" dot>Hoàn thành</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

  const weekDays = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
          Phân công giảng dạy
        </h3>
        {teacher && (
          <span className={styles.teacherName}>{teacher.fullName}</span>
        )}
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
          </span>
          <span className={styles.statValue}>{stats.totalClasses}</span>
          <span className={styles.statLabel}>Tổng số lớp</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </span>
          <span className={styles.statValue}>{stats.totalPeriods}</span>
          <span className={styles.statLabel}>Tổng số tiết</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </span>
          <span className={styles.statValue}>{stats.homeroomCount}</span>
          <span className={styles.statLabel}>Số lớp chủ nhiệm</span>
        </div>
      </div>

      <div className={styles.scheduleSection}>
        <h4 className={styles.sectionTitle}>Lịch dạy trong tuần</h4>
        <div className={styles.scheduleGrid}>
          <div className={styles.scheduleHeader}>
            <div className={styles.scheduleCell}></div>
            {weekDays.map(day => (
              <div key={day} className={styles.scheduleCell}>{day}</div>
            ))}
          </div>
          {[1, 2, 3, 4, 5, 6].map(period => (
            <div key={period} className={styles.scheduleRow}>
              <div className={styles.scheduleCell}>Tiết {period}</div>
              {weekDays.map(day => (
                <div key={`${day}-${period}`} className={styles.scheduleCell}>
                  {assignments.find(a => 
                    a.dayOfWeek === day && a.period === period
                  )?.className && (
                    <span className={styles.scheduleItem}>
                      {assignments.find(a => 
                        a.dayOfWeek === day && a.period === period
                      )?.className}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.tableSection}>
        <h4 className={styles.sectionTitle}>Danh sách phân công</h4>
        {Object.entries(groupedAssignments).map(([year, yearAssignments]) => (
          <div key={year} className={styles.yearGroup}>
            <h5 className={styles.yearTitle}>Năm học: {year}</h5>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Lớp</th>
                    <th>Môn học</th>
                    <th>Số tiết/tuần</th>
                    <th>Học kỳ</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {yearAssignments.map((assignment, index) => (
                    <tr key={index}>
                      <td>
                        <span className={styles.className}>{assignment.className}</span>
                        {assignment.isHomeroom && (
                          <span className={styles.homeroomBadge}>CN</span>
                        )}
                      </td>
                      <td>{assignment.subjectName || assignment.subject}</td>
                      <td>{assignment.periodsPerWeek || 0}</td>
                      <td>{assignment.semester || 'Học kỳ 1'}</td>
                      <td>{getStatusBadge(assignment.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        {assignments.length === 0 && (
          <div className={styles.emptyState}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
            <p>Chưa có phân công giảng dạy</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherAssignmentCard;
