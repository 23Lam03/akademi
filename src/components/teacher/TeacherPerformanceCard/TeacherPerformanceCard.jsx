import { useMemo } from 'react';
import { Radar, Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler
} from 'chart.js';
import Badge from '../../ui/Badge';
import styles from './TeacherPerformanceCard.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement,
  ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler);

const TeacherPerformanceCard = ({ performance = [], teacher }) => {
  const currentPerformance = performance[0] || {};

  const stats = useMemo(() => {
    const avgCompletion = performance.length > 0
      ? performance.reduce((sum, p) => sum + (p.curriculumCompletion || 0), 0) / performance.length
      : 0;
    const avgRating = performance.length > 0
      ? performance.reduce((sum, p) => sum + (p.overallRating || 0), 0) / performance.length
      : 0;
    return {
      avgCompletion: avgCompletion.toFixed(1),
      avgRating: avgRating.toFixed(1),
      classCount: currentPerformance.classCount || 0,
      studentCount: currentPerformance.studentCount || 0,
    };
  }, [performance, currentPerformance]);

  const radarData = useMemo(() => ({
    labels: [
      'Kỹ năng giảng dạy',
      'Tương tác học sinh',
      'Hoàn thành chương trình',
      'Phát triển chuyên môn',
      'Điểm danh',
      'Đúng giờ',
      'Hợp tác',
      'Đổi mới',
    ],
    datasets: [
      {
        label: 'Điểm đánh giá',
        data: [
          currentPerformance.teachingSkill || 0,
          currentPerformance.studentEngagement || 0,
          currentPerformance.curriculumCompletion || 0,
          currentPerformance.professionalDevelopment || 0,
          currentPerformance.attendance || 0,
          currentPerformance.punctuality || 0,
          currentPerformance.collaboration || 0,
          currentPerformance.innovation || 0,
        ],
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: '#3B82F6',
        borderWidth: 2,
        pointBackgroundColor: '#3B82F6',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#3B82F6',
      },
    ],
  }), [currentPerformance]);

  const semesterData = useMemo(() => ({
    labels: performance.slice().reverse().map(p => p.semester || 'HK'),
    datasets: [
      {
        label: 'Hiệu suất (%)',
        data: performance.slice().reverse().map(p => p.curriculumCompletion || 0),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 8,
      },
    ],
  }), [performance]);

  const progressData = useMemo(() => ({
    labels: performance.slice().reverse().map(p => p.date || ''),
    datasets: [
      {
        label: 'Điểm đánh giá',
        data: performance.slice().reverse().map(p => p.overallRating || 0),
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  }), [performance]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
      },
    },
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 10,
        ticks: {
          stepSize: 2,
        },
      },
    },
  };

  const getRatingBadge = (rating) => {
    if (rating >= 9) return <Badge variant="success" size="sm">Xuất sắc</Badge>;
    if (rating >= 8) return <Badge variant="info" size="sm">Tốt</Badge>;
    if (rating >= 7) return <Badge variant="warning" size="sm">Khá</Badge>;
    return <Badge variant="danger" size="sm">Cần cải thiện</Badge>;
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          Đánh giá hiệu suất
        </h3>
        {teacher && (
          <span className={styles.teacherName}>{teacher.fullName}</span>
        )}
      </div>

      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Tỷ lệ hoàn thành</span>
          <span className={styles.kpiValue}>{stats.avgCompletion}%</span>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${stats.avgCompletion}%` }}></div>
          </div>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Đánh giá TB</span>
          <span className={styles.kpiValuePrimary}>{stats.avgRating}/10</span>
          {getRatingBadge(parseFloat(stats.avgRating))}
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Số lớp</span>
          <span className={styles.kpiValue}>{stats.classCount}</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Số học sinh</span>
          <span className={styles.kpiValue}>{stats.studentCount}</span>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        <div className={styles.chartContainer}>
          <h4 className={styles.chartTitle}>Radar đánh giá 8 tiêu chí</h4>
          <div className={styles.chartWrapper}>
            <Radar data={radarData} options={radarOptions} />
          </div>
        </div>
        <div className={styles.chartContainer}>
          <h4 className={styles.chartTitle}>Hiệu suất theo học kỳ</h4>
          <div className={styles.chartWrapper}>
            <Bar data={semesterData} options={chartOptions} />
          </div>
        </div>
        <div className={`${styles.chartContainer} ${styles.fullWidth}`}>
          <h4 className={styles.chartTitle}>Tiến độ theo thời gian</h4>
          <div className={styles.chartWrapper}>
            <Line data={progressData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className={styles.tableSection}>
        <h4 className={styles.tableTitle}>Chi tiết các tiêu chí</h4>
        <div className={styles.metricsTable}>
          {[
            { key: 'teachingSkill', label: 'Kỹ năng giảng dạy' },
            { key: 'studentEngagement', label: 'Tương tác học sinh' },
            { key: 'curriculumCompletion', label: 'Hoàn thành chương trình' },
            { key: 'professionalDevelopment', label: 'Phát triển chuyên môn' },
            { key: 'attendance', label: 'Điểm danh' },
            { key: 'punctuality', label: 'Đúng giờ' },
            { key: 'collaboration', label: 'Hợp tác' },
            { key: 'innovation', label: 'Đổi mới' },
          ].map((metric) => (
            <div key={metric.key} className={styles.metricRow}>
              <span className={styles.metricLabel}>{metric.label}</span>
              <div className={styles.metricScoreWrapper}>
                <div className={styles.metricBar}>
                  <div
                    className={styles.metricBarFill}
                    style={{ width: `${(currentPerformance[metric.key] || 0) * 10}%` }}
                  ></div>
                </div>
                <span className={styles.metricScore}>{currentPerformance[metric.key]?.toFixed(1) || '0.0'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeacherPerformanceCard;
