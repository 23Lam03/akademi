import { useMemo } from 'react';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { mockClasses } from '../../../data/mock/mockClasses';
import styles from './StudentStatistics.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const StudentStatistics = ({ students = [], scores = [], tuition = [] }) => {
  const stats = useMemo(() => {
    const totalStudents = students.length;
    const maleStudents = students.filter((s) => s.gender === 'Nam').length;
    const femaleStudents = students.filter((s) => s.gender === 'Nu').length;

    const studentsByGrade = mockClasses.reduce((acc, cls) => {
      const gradeLabel = `Khoi ${cls.grade}`;
      if (!acc[gradeLabel]) {
        acc[gradeLabel] = 0;
      }
      acc[gradeLabel] += students.filter((s) => s.classId === cls.id).length;
      return acc;
    }, {});

    const gradeLabels = Object.keys(studentsByGrade);
    const gradeCounts = Object.values(studentsByGrade);

    const averageScore =
      students.length > 0
        ? (students.reduce((sum, s) => sum + (s.averageScore || 0), 0) / students.length).toFixed(1)
        : 0;

    const studentsWithDebt = students.filter(
      (s) => s.tuitionStatus === 'unpaid' || s.tuitionStatus === 'partial'
    ).length;

    const topStudents = [...students]
      .filter((s) => s.averageScore)
      .sort((a, b) => b.averageScore - a.averageScore)
      .slice(0, 3);

    const recentEnrollments = [...students]
      .sort((a, b) => new Date(b.enrollmentDate || 0) - new Date(a.enrollmentDate || 0))
      .slice(0, 5);

    return {
      totalStudents,
      maleStudents,
      femaleStudents,
      studentsByGrade,
      gradeLabels,
      gradeCounts,
      averageScore,
      studentsWithDebt,
      topStudents,
      recentEnrollments,
    };
  }, [students, scores, tuition]);

  const genderChartData = {
    labels: ['Nam', 'Nu'],
    datasets: [
      {
        data: [stats.maleStudents, stats.femaleStudents],
        backgroundColor: ['#6366F1', '#EC4899'],
        borderColor: ['#4F46E5', '#DB2777'],
        borderWidth: 2,
      },
    ],
  };

  const gradeChartData = {
    labels: stats.gradeLabels,
    datasets: [
      {
        label: 'So luong hoc sinh',
        data: stats.gradeCounts,
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)',
        ],
        borderColor: ['#6366F1', '#8B5CF6', '#EC4899'],
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        borderRadius: 8,
      },
    },
  };

  const barOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          stepSize: 5,
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  const getMedalIcon = (index) => {
    if (index === 0) {
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#F59E0B" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">1</text>
        </svg>
      );
    }
    if (index === 1) {
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#9CA3AF" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">2</text>
        </svg>
      );
    }
    if (index === 2) {
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#D97706" />
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">3</text>
        </svg>
      );
    }
    return null;
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.iconWrapper}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18" />
              <path d="M18 17V9" />
              <path d="M13 17V5" />
              <path d="M8 17v-3" />
            </svg>
          </div>
          <h3 className={styles.title}>Thong ke hoc sinh</h3>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.statsRow}>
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
              <span className={styles.statNumber}>{stats.totalStudents}</span>
              <span className={styles.statLabel}>Tong hoc sinh</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: 'rgba(52, 211, 153, 0.15)', color: 'var(--color-success)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.averageScore}</span>
              <span className={styles.statLabel}>Diem TB trung binh</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: 'var(--color-danger)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.studentsWithDebt}</span>
              <span className={styles.statLabel}>Hoc sinh no hoc phi</span>
            </div>
          </div>
        </div>

        <div className={styles.chartsRow}>
          <div className={styles.chartCard}>
            <h4 className={styles.chartTitle}>Ty le Nam / Nu</h4>
            <div className={styles.chartContainer}>
              <Pie data={genderChartData} options={chartOptions} />
            </div>
            <div className={styles.chartLegend}>
              <div className={styles.legendItem}>
                <div className={styles.legendDot} style={{ backgroundColor: '#6366F1' }} />
                <span>Nam: {stats.maleStudents}</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendDot} style={{ backgroundColor: '#EC4899' }} />
                <span>Nu: {stats.femaleStudents}</span>
              </div>
            </div>
          </div>

          <div className={styles.chartCard}>
            <h4 className={styles.chartTitle}>Hoc sinh theo khoi</h4>
            <div className={styles.chartContainerBar}>
              <Bar data={gradeChartData} options={barOptions} />
            </div>
          </div>
        </div>

        <div className={styles.listsRow}>
          <div className={styles.listCard}>
            <h4 className={styles.listTitle}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              Top 3 hoc sinh xuat sac
            </h4>
            <div className={styles.topList}>
              {stats.topStudents.map((student, index) => (
                <div key={student.id} className={styles.topItem}>
                  <div className={styles.topRank}>{getMedalIcon(index)}</div>
                  <div className={styles.topInfo}>
                    <span className={styles.topName}>{student.fullName}</span>
                    <span className={styles.topClass}>{student.className}</span>
                  </div>
                  <div className={styles.topScore}>
                    <span className={styles.scoreValue}>{student.averageScore?.toFixed(1)}</span>
                    <span className={styles.scoreLabel}>diem TB</span>
                  </div>
                </div>
              ))}
              {stats.topStudents.length === 0 && (
                <p className={styles.emptyText}>Chua co du lieu</p>
              )}
            </div>
          </div>

          <div className={styles.listCard}>
            <h4 className={styles.listTitle}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              Hoc sinh moi nhat
            </h4>
            <div className={styles.recentList}>
              {stats.recentEnrollments.map((student) => (
                <div key={student.id} className={styles.recentItem}>
                  <div className={styles.recentAvatar}>
                    {student.fullName?.charAt(0).toUpperCase()}
                  </div>
                  <div className={styles.recentInfo}>
                    <span className={styles.recentName}>{student.fullName}</span>
                    <span className={styles.recentMeta}>
                      {student.className} - {student.studentCode}
                    </span>
                  </div>
                </div>
              ))}
              {stats.recentEnrollments.length === 0 && (
                <p className={styles.emptyText}>Chua co du lieu</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentStatistics;
