import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import styles from './ScheduleStatistics.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M3 9H21" stroke="currentColor" strokeWidth="2"/>
    <path d="M8 2V6M16 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const BuildingIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="2" width="16" height="20" rx="1" stroke="currentColor" strokeWidth="2"/>
    <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2"/>
    <path d="M9 22V17M15 22V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M12 3L2 20H22L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M12 10V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="17" r="1" fill="currentColor"/>
  </svg>
);

const KpiCard = ({ icon: Icon, label, value, color }) => (
  <div className={styles.kpiCard}>
    <div className={`${styles.kpiIcon} ${styles[color]}`}>
      <Icon />
    </div>
    <div className={styles.kpiContent}>
      <span className={styles.kpiValue}>{value}</span>
      <span className={styles.kpiLabel}>{label}</span>
    </div>
  </div>
);

const ChartCard = ({ title, children }) => (
  <div className={styles.chartCard}>
    <h4 className={styles.chartTitle}>{title}</h4>
    <div className={styles.chartContainer}>
      {children}
    </div>
  </div>
);

const ScheduleStatistics = ({ schedules = [], rooms = [], exams = [] }) => {
  const stats = useMemo(() => {
    const totalSchedules = schedules.length;
    const totalPeriods = schedules.length;
    const totalRooms = rooms.length;
    const conflictingSchedules = new Set(
      schedules.filter((s) => s.hasConflict).map((s) => s.id)
    ).size;

    return {
      totalSchedules,
      totalPeriods,
      totalRooms,
      conflictingSchedules,
    };
  }, [schedules, rooms]);

  const dayChartData = useMemo(() => {
    const dayNames = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
    const dayCounts = [0, 0, 0, 0, 0, 0];

    schedules.forEach((schedule) => {
      const dayIndex = schedule.dayOfWeek - 2;
      if (dayIndex >= 0 && dayIndex < 6) {
        dayCounts[dayIndex]++;
      }
    });

    return {
      labels: dayNames,
      datasets: [
        {
          label: 'Số tiết học',
          data: dayCounts,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#3b82f6',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
        },
      ],
    };
  }, [schedules]);

  const subjectChartData = useMemo(() => {
    const subjectCounts = {};
    schedules.forEach((schedule) => {
      const subjectName = schedule.subjectName;
      subjectCounts[subjectName] = (subjectCounts[subjectName] || 0) + 1;
    });

    const sortedSubjects = Object.entries(subjectCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    const colors = [
      '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444',
      '#06b6d4', '#6366f1', '#14b8a6', '#ec4899', '#a855f7',
    ];

    return {
      labels: sortedSubjects.map(([name]) => name),
      datasets: [
        {
          label: 'Số tiết học',
          data: sortedSubjects.map(([, count]) => count),
          backgroundColor: colors,
          borderColor: colors.map((c) => c),
          borderWidth: 1,
          borderRadius: 6,
        },
      ],
    };
  }, [schedules]);

  const roomUsageData = useMemo(() => {
    const statusCounts = {
      available: 0,
      in_use: 0,
      maintenance: 0,
    };

    rooms.forEach((room) => {
      const status = room.status || 'available';
      if (statusCounts.hasOwnProperty(status)) {
        statusCounts[status]++;
      }
    });

    return {
      labels: ['Sẵn sàng', 'Đang sử dụng', 'Bảo trì'],
      datasets: [
        {
          data: [statusCounts.available, statusCounts.in_use, statusCounts.maintenance],
          backgroundColor: ['#22c55e', '#3b82f6', '#f59e0b'],
          borderColor: ['#16a34a', '#2563eb', '#d97706'],
          borderWidth: 2,
        },
      ],
    };
  }, [rooms]);

  const examMonthData = useMemo(() => {
    const monthNames = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    const monthCounts = new Array(12).fill(0);

    exams.forEach((exam) => {
      const month = new Date(exam.examDate).getMonth();
      monthCounts[month]++;
    });

    return {
      labels: monthNames,
      datasets: [
        {
          label: 'Số lịch thi',
          data: monthCounts,
          backgroundColor: 'rgba(139, 92, 246, 0.8)',
          borderColor: '#8b5cf6',
          borderWidth: 2,
          borderRadius: 6,
        },
      ],
    };
  }, [exams]);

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
        titleFont: { size: 14, weight: '600' },
        bodyFont: { size: 13 },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: { size: 12 },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          font: { size: 12 },
          stepSize: 1,
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 12 },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        borderRadius: 8,
      },
    },
    cutout: '65%',
  };

  return (
    <div className={styles.statisticsWrapper}>
      <div className={styles.kpiGrid}>
        <KpiCard icon={CalendarIcon} label="Tổng lịch" value={stats.totalSchedules} color="blue" />
        <KpiCard icon={ClockIcon} label="Tổng tiết" value={stats.totalPeriods} color="purple" />
        <KpiCard icon={BuildingIcon} label="Tổng phòng" value={stats.totalRooms} color="green" />
        <KpiCard
          icon={AlertIcon}
          label="Lịch bị xung đột"
          value={stats.conflictingSchedules}
          color="red"
        />
      </div>

      <div className={styles.chartsGrid}>
        <ChartCard title="Tiết học theo ngày trong tuần">
          <Line data={dayChartData} options={chartOptions} />
        </ChartCard>

        <ChartCard title="Tiết học theo môn học">
          <Bar data={subjectChartData} options={chartOptions} />
        </ChartCard>

        <ChartCard title="Tỷ lệ sử dụng phòng">
          <Doughnut data={roomUsageData} options={doughnutOptions} />
        </ChartCard>

        <ChartCard title="Lịch thi theo tháng">
          <Bar data={examMonthData} options={chartOptions} />
        </ChartCard>
      </div>
    </div>
  );
};

export default ScheduleStatistics;
