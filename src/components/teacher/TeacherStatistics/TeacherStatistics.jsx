import { useMemo } from 'react';
import { Pie, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler
} from 'chart.js';
import Badge from '../../ui/Badge';
import styles from './TeacherStatistics.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement,
  ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler);

const TeacherStatistics = ({ teachers = [], performance = [], assignments = [] }) => {
  const stats = useMemo(() => {
    const total = teachers.length;
    const active = teachers.filter(t => t.status === 'active').length;
    const inactive = teachers.filter(t => t.status === 'inactive' || t.status === 'onleave').length;
    const excellent = teachers.filter(t => {
      const perf = performance.find(p => p.teacherId === t.id);
      return perf && perf.overallRating >= 9;
    }).length;
    return { total, active, inactive, excellent };
  }, [teachers, performance]);

  const genderData = useMemo(() => {
    const male = teachers.filter(t => t.gender === 'Nam').length;
    const female = teachers.filter(t => t.gender === 'Nữ').length;
    return {
      labels: ['Nam', 'Nữ'],
      datasets: [
        {
          data: [male, female],
          backgroundColor: ['#3B82F6', '#EC4899'],
          borderWidth: 0,
        },
      ],
    };
  }, [teachers]);

  const experienceData = useMemo(() => {
    const ranges = {
      '0-3 năm': 0,
      '4-7 năm': 0,
      '8-12 năm': 0,
      '13+ năm': 0,
    };
    teachers.forEach(t => {
      const exp = t.experienceYears || 0;
      if (exp <= 3) ranges['0-3 năm']++;
      else if (exp <= 7) ranges['4-7 năm']++;
      else if (exp <= 12) ranges['8-12 năm']++;
      else ranges['13+ năm']++;
    });
    return {
      labels: Object.keys(ranges),
      datasets: [
        {
          label: 'Số giáo viên',
          data: Object.values(ranges),
          backgroundColor: [
            'rgba(59, 130, 246, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(139, 92, 246, 0.8)',
          ],
          borderRadius: 8,
        },
      ],
    };
  }, [teachers]);

  const salaryData = useMemo(() => {
    const ranges = {
      '< 10M': 0,
      '10M-13M': 0,
      '13M-16M': 0,
      '> 16M': 0,
    };
    teachers.forEach(t => {
      const salary = t.salary || 0;
      if (salary < 10000000) ranges['< 10M']++;
      else if (salary <= 13000000) ranges['10M-13M']++;
      else if (salary <= 16000000) ranges['13M-16M']++;
      else ranges['> 16M']++;
    });
    return {
      labels: Object.keys(ranges),
      datasets: [
        {
          label: 'Số giáo viên',
          data: Object.values(ranges),
          backgroundColor: [
            'rgba(239, 68, 68, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(59, 130, 246, 0.8)',
          ],
          borderRadius: 8,
        },
      ],
    };
  }, [teachers]);

  const topTeachers = useMemo(() => {
    return teachers
      .map(t => {
        const perf = performance.find(p => p.teacherId === t.id);
        return {
          ...t,
          rating: perf?.overallRating || 0,
        };
      })
      .filter(t => t.rating > 0)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
  }, [teachers, performance]);

  const recentHires = useMemo(() => {
    return [...teachers]
      .filter(t => t.joinDate)
      .sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate))
      .slice(0, 5);
  }, [teachers]);

  const expiringContracts = useMemo(() => {
    return teachers.slice(0, 5);
  }, [teachers]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 16,
          usePointStyle: true,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 16,
          usePointStyle: true,
        },
      },
    },
  };

  const getInitialsColor = (name) => {
    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const getMedal = (index) => {
    switch (index) {
      case 0:
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#F59E0B" className={styles.medal}>
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
        );
      case 1:
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#9CA3AF" className={styles.medal}>
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
        );
      case 2:
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#D97706" className={styles.medal}>
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
          Thống kê giáo viên
        </h3>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statIcon} style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </span>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.total}</span>
            <span className={styles.statLabel}>Tổng GV</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statIcon} style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </span>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.active}</span>
            <span className={styles.statLabel}>Đang dạy</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statIcon} style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </span>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.inactive}</span>
            <span className={styles.statLabel}>Tạm nghỉ</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statIcon} style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#8B5CF6' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </span>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.excellent}</span>
            <span className={styles.statLabel}>Xuất sắc</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        <div className={styles.chartContainer}>
          <h4 className={styles.chartTitle}>Phân bố theo giới tính</h4>
          <div className={styles.chartWrapper}>
            <Pie data={genderData} options={pieOptions} />
          </div>
        </div>
        <div className={styles.chartContainer}>
          <h4 className={styles.chartTitle}>Phân bố theo kinh nghiệm</h4>
          <div className={styles.chartWrapper}>
            <Bar data={experienceData} options={chartOptions} />
          </div>
        </div>
        <div className={styles.chartContainer}>
          <h4 className={styles.chartTitle}>Phân bố theo mức lương</h4>
          <div className={styles.chartWrapper}>
            <Doughnut data={salaryData} options={pieOptions} />
          </div>
        </div>
      </div>

      <div className={styles.listsGrid}>
        <div className={styles.listSection}>
          <h4 className={styles.sectionTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            Top 3 giáo viên xuất sắc
          </h4>
          <div className={styles.teacherList}>
            {topTeachers.length > 0 ? (
              topTeachers.map((teacher, index) => (
                <div key={teacher.id} className={styles.teacherItem}>
                  <div className={styles.teacherRank}>{getMedal(index)}</div>
                  <div
                    className={styles.teacherAvatar}
                    style={{ backgroundColor: getInitialsColor(teacher.fullName) }}
                  >
                    {teacher.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </div>
                  <div className={styles.teacherInfo}>
                    <span className={styles.teacherName}>{teacher.fullName}</span>
                    <span className={styles.teacherSubject}>{teacher.subjectName}</span>
                  </div>
                  <div className={styles.teacherRating}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    <span>{teacher.rating.toFixed(1)}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className={styles.emptyText}>Chưa có dữ liệu đánh giá</p>
            )}
          </div>
        </div>

        <div className={styles.listSection}>
          <h4 className={styles.sectionTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <line x1="20" y1="8" x2="20" y2="14" />
              <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
            Tuyển dụng gần đây
          </h4>
          <div className={styles.teacherList}>
            {recentHires.map((teacher) => (
              <div key={teacher.id} className={styles.teacherItem}>
                <div
                  className={styles.teacherAvatar}
                  style={{ backgroundColor: getInitialsColor(teacher.fullName) }}
                >
                  {teacher.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div className={styles.teacherInfo}>
                  <span className={styles.teacherName}>{teacher.fullName}</span>
                  <span className={styles.teacherSubject}>{teacher.subjectName}</span>
                </div>
                <span className={styles.joinDate}>
                  {new Date(teacher.joinDate).toLocaleDateString('vi-VN', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.listSection}>
          <h4 className={styles.sectionTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
            Sắp hết hạn hợp đồng
          </h4>
          <div className={styles.teacherList}>
            {expiringContracts.slice(0, 3).map((teacher) => (
              <div key={teacher.id} className={styles.teacherItem}>
                <div
                  className={styles.teacherAvatar}
                  style={{ backgroundColor: getInitialsColor(teacher.fullName) }}
                >
                  {teacher.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div className={styles.teacherInfo}>
                  <span className={styles.teacherName}>{teacher.fullName}</span>
                  <span className={styles.teacherSubject}>{teacher.subjectName}</span>
                </div>
                <Badge variant="warning" size="sm">30 ngày</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherStatistics;
