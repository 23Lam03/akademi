import { useState, useMemo } from 'react';
import EmptyState from '../../common/EmptyState/EmptyState';
import Button from '../../ui/Button';
import styles from './ClassStudents.module.css';

const ClassStudents = ({ classId, students = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredStudents = useMemo(() => {
    if (!searchTerm) return students;
    const term = searchTerm.toLowerCase();
    return students.filter(
      (s) =>
        s.fullName?.toLowerCase().includes(term) ||
        s.studentCode?.toLowerCase().includes(term) ||
        s.email?.toLowerCase().includes(term)
    );
  }, [students, searchTerm]);

  const stats = useMemo(() => {
    const total = filteredStudents.length;
    const male = filteredStudents.filter((s) => s.gender === 'Nam').length;
    const female = filteredStudents.filter((s) => s.gender === 'Nữ').length;
    const avgScore =
      total > 0
        ? filteredStudents.reduce((sum, s) => sum + (s.averageScore || 0), 0) / total
        : 0;
    return { total, male, female, avgScore };
  }, [filteredStudents]);

  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredStudents.slice(start, start + itemsPerPage);
  }, [filteredStudents, currentPage]);

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);

  const getInitialsColor = (name) => {
    const colors = [
      '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
      '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const getScoreColor = (score) => {
    if (score >= 8.5) return styles.scoreExcellent;
    if (score >= 7.0) return styles.scoreGood;
    if (score >= 5.5) return styles.scoreAverage;
    return styles.scorePoor;
  };

  const handleExport = () => {
    const headers = ['Ma HS', 'Ho ten', 'Gioi tinh', 'Ngay sinh', 'Email', 'Diem TB'];
    const rows = filteredStudents.map((s) => [
      s.studentCode,
      s.fullName,
      s.gender,
      s.dateOfBirth,
      s.email,
      s.averageScore?.toFixed(1) || '-',
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `danh_sach_lop_${classId}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  if (students.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <EmptyState
          variant="search"
          title="Chua co hoc sinh"
          description="Lop nay chua co hoc sinh nao."
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.searchWrapper}>
          <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Tim kiem hoc sinh..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <Button variant="outline" size="sm" onClick={handleExport}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Xuat Excel
        </Button>
      </div>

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
            <span className={styles.statLabel}>Tong</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.male}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="14" r="5" />
              <path d="M19 5l-5.4 5.4M19 5h-5M19 5v5" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.male}</span>
            <span className={styles.statLabel}>Nam</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.female}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="5" />
              <path d="M12 13v8M9 18h6" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.female}</span>
            <span className={styles.statLabel}>Nu</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.avgScore}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.avgScore.toFixed(1)}</span>
            <span className={styles.statLabel}>Diem TB</span>
          </div>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th></th>
              <th>Ma HS</th>
              <th>Ho ten</th>
              <th>Ngay sinh</th>
              <th>Email</th>
              <th>Diem TB</th>
            </tr>
          </thead>
          <tbody>
            {paginatedStudents.length === 0 ? (
              <tr>
                <td colSpan="6" className={styles.noData}>
                  Khong tim thay hoc sinh nao
                </td>
              </tr>
            ) : (
              paginatedStudents.map((student) => (
                <tr key={student.id} className={styles.row}>
                  <td>
                    <div
                      className={styles.avatar}
                      style={{ backgroundColor: getInitialsColor(student.fullName) }}
                    >
                      {student.fullName?.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                    </div>
                  </td>
                  <td className={styles.code}>{student.studentCode}</td>
                  <td>{student.fullName}</td>
                  <td>{student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString('vi-VN') : '-'}</td>
                  <td className={styles.email}>{student.email}</td>
                  <td>
                    <span className={`${styles.score} ${getScoreColor(student.averageScore)}`}>
                      {student.averageScore?.toFixed(1) || '-'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <span className={styles.paginationInfo}>
            Hien {((currentPage - 1) * itemsPerPage) + 1} - {Math.min(currentPage * itemsPerPage, filteredStudents.length)} cua {filteredStudents.length}
          </span>
          <div className={styles.paginationBtns}>
            <button
              className={styles.pageBtn}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`${styles.pageBtn} ${page === currentPage ? styles.active : ''}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            <button
              className={styles.pageBtn}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassStudents;
