import { useMemo } from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  Arc,
  Tooltip,
  Legend,
} from 'chart.js';
import { formatDate } from '../../../utils/helpers';
import styles from './AttendanceCard.module.css';

ChartJS.register(Arc, Tooltip, Legend);

const AttendanceCard = ({ attendance = [], student }) => {
  const attendanceStats = useMemo(() => {
    if (!attendance.length) {
      return {
        totalDays: 0,
        present: 0,
        presentPercent: 0,
        excused: 0,
        excusedPercent: 0,
        absent: 0,
        absentPercent: 0,
        monthlyData: [],
      };
    }

    const present = attendance.filter((a) => a.status === 'present').length;
    const excused = attendance.filter((a) => a.status === 'excused').length;
    const absent = attendance.filter((a) => a.status === 'absent').length;
    const total = attendance.length;

    const monthlyData = attendance.reduce((acc, record) => {
      const month = record.date?.substring(0, 7) || 'Unknown';
      if (!acc[month]) {
        acc[month] = { present: 0, excused: 0, absent: 0, total: 0 };
      }
      acc[month][record.status] = (acc[month][record.status] || 0) + 1;
      acc[month].total += 1;
      return acc;
    }, {});

    const monthlyList = Object.entries(monthlyData)
      .map(([month, data]) => ({
        month,
        ...data,
        presentPercent: data.total > 0 ? ((data.present / data.total) * 100).toFixed(0) : 0,
      }))
      .sort((a, b) => b.month.localeCompare(a.month));

    return {
      totalDays: total,
      present,
      presentPercent: total > 0 ? ((present / total) * 100).toFixed(0) : 0,
      excused,
      excusedPercent: total > 0 ? ((excused / total) * 100).toFixed(0) : 0,
      absent,
      absentPercent: total > 0 ? ((absent / total) * 100).toFixed(0) : 0,
      monthlyData: monthlyList,
    };
  }, [attendance]);

  const chartData = {
    labels: ['Di hoc', 'Vang co phep', 'Vang khong phep'],
    datasets: [
      {
        data: [
          attendanceStats.present,
          attendanceStats.excused,
          attendanceStats.absent,
        ],
        backgroundColor: [
          '#10B981',
          '#F59E0B',
          '#EF4444',
        ],
        borderColor: [
          '#059669',
          '#D97706',
          '#DC2626',
        ],
        borderWidth: 2,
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
        callbacks: {
          label: (context) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            const percent = attendanceStats.totalDays > 0
              ? ((value / attendanceStats.totalDays) * 100).toFixed(0)
              : 0;
            return `${label}: ${value} (${percent}%)`;
          },
        },
      },
    },
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.iconWrapper}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
              <path d="M8 14h.01" />
              <path d="M12 14h.01" />
              <path d="M16 14h.01" />
              <path d="M8 18h.01" />
              <path d="M12 18h.01" />
              <path d="M16 18h.01" />
            </svg>
          </div>
          <h3 className={styles.title}>Diem danh</h3>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.statsGrid}>
          <div className={styles.totalDays}>
            <span className={styles.totalNumber}>{attendanceStats.totalDays}</span>
            <span className={styles.totalLabel}>Tong buoi hoc</span>
          </div>

          <div className={styles.chartSection}>
            <div className={styles.chartContainer}>
              <Pie data={chartData} options={chartOptions} />
            </div>
          </div>

          <div className={styles.legendSection}>
            <div className={`${styles.legendItem} ${styles.present}`}>
              <div className={styles.legendDot} />
              <div className={styles.legendInfo}>
                <span className={styles.legendValue}>{attendanceStats.present}</span>
                <span className={styles.legendPercent}>({attendanceStats.presentPercent}%)</span>
              </div>
              <span className={styles.legendLabel}>Di hoc</span>
            </div>
            <div className={`${styles.legendItem} ${styles.excused}`}>
              <div className={styles.legendDot} />
              <div className={styles.legendInfo}>
                <span className={styles.legendValue}>{attendanceStats.excused}</span>
                <span className={styles.legendPercent}>({attendanceStats.excusedPercent}%)</span>
              </div>
              <span className={styles.legendLabel}>Vang co phep</span>
            </div>
            <div className={`${styles.legendItem} ${styles.absent}`}>
              <div className={styles.legendDot} />
              <div className={styles.legendInfo}>
                <span className={styles.legendValue}>{attendanceStats.absent}</span>
                <span className={styles.legendPercent}>({attendanceStats.absentPercent}%)</span>
              </div>
              <span className={styles.legendLabel}>Vang khong phep</span>
            </div>
          </div>
        </div>

        {attendanceStats.monthlyData.length > 0 && (
          <div className={styles.monthlySection}>
            <h4 className={styles.sectionTitle}>Chi tiet theo thang</h4>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Thang</th>
                    <th>Tong</th>
                    <th>Di hoc</th>
                    <th>Vang phep</th>
                    <th>Vang</th>
                    <th>Ti le</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceStats.monthlyData.map((month) => (
                    <tr key={month.month}>
                      <td className={styles.monthCell}>{month.month}</td>
                      <td>{month.total}</td>
                      <td className={styles.presentCell}>{month.present}</td>
                      <td className={styles.excusedCell}>{month.excused}</td>
                      <td className={styles.absentCell}>{month.absent}</td>
                      <td>
                        <div className={styles.progressBar}>
                          <div
                            className={`${styles.progressFill} ${styles.presentFill}`}
                            style={{ width: `${month.presentPercent}%` }}
                          />
                        </div>
                        <span className={styles.progressText}>{month.presentPercent}%</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceCard;
