import { useMemo } from 'react';
import EmptyState from '../../common/EmptyState/EmptyState';
import styles from './ClassTeachers.module.css';

const ClassTeachers = ({ classId, teachers = [], assignments = [] }) => {
  const stats = useMemo(() => {
    const total = teachers.length;
    const subjects = [...new Set(teachers.map((t) => t.subjectName))].length;
    return { total, subjects };
  }, [teachers]);

  const getInitialsColor = (name) => {
    const colors = [
      '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
      '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const getSubjectColor = (subjectId) => {
    const subjectColors = {
      toan: '#3B82F6',
      van: '#10B981',
      anh: '#F59E0B',
      ly: '#EF4444',
      hoa: '#8B5CF6',
      sinh: '#EC4899',
      su: '#06B6D4',
      dia: '#84CC16',
      gdcd: '#F97316',
      tin: '#6366F1',
      td: '#14B8A6',
      amnhac: '#D946EF',
    };
    return subjectColors[subjectId] || '#6B7280';
  };

  if (teachers.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <EmptyState
          variant="search"
          title="Chua co giao vien"
          description="Lop nay chua co giao vien nao giang day."
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.total}</span>
            <span className={styles.statLabel}>Tong GV</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.subject}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.subjects}</span>
            <span className={styles.statLabel}>Mon giang day</span>
          </div>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th></th>
              <th>Ma GV</th>
              <th>Ho ten</th>
              <th>Mon</th>
              <th>So tiet/tuan</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => {
              const assignment = assignments.find((a) => a.teacherId === teacher.id);
              return (
                <tr key={teacher.id} className={styles.row}>
                  <td>
                    <div
                      className={styles.avatar}
                      style={{ backgroundColor: getInitialsColor(teacher.fullName) }}
                    >
                      {teacher.fullName?.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                    </div>
                  </td>
                  <td className={styles.code}>{teacher.teacherCode}</td>
                  <td>{teacher.fullName}</td>
                  <td>
                    <span
                      className={styles.subjectBadge}
                      style={{ backgroundColor: `${getSubjectColor(teacher.subjectId)}20`, color: getSubjectColor(teacher.subjectId) }}
                    >
                      {teacher.subjectName}
                    </span>
                  </td>
                  <td>{assignment?.lessonsPerWeek || '-'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClassTeachers;
