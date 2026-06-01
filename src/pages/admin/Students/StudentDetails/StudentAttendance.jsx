import { useState, useMemo } from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Card, Badge } from '../../../../components/ui';
import styles from './StudentAttendance.module.css';

ChartJS.register(ArcElement, Tooltip, Legend);

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const XCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="15" y1="9" x2="9" y2="15" />
    <line x1="9" y1="9" x2="15" y2="15" />
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const AlertCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const generateMockAttendance = (studentId) => {
  const records = [];
  const months = ['2025-09', '2025-10', '2025-11', '2025-12', '2026-01'];
  
  months.forEach(month => {
    const daysInMonth = new Date(month.split('-')[0], month.split('-')[1], 0).getDate();
    const schoolDays = Math.floor(daysInMonth * 0.7);
    const present = Math.floor(schoolDays * (0.85 + Math.random() * 0.12));
    const absent = schoolDays - present;
    const late = Math.floor(Math.random() * 3);
    
    records.push({
      month,
      monthName: new Date(month + '-01').toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' }),
      schoolDays,
      present,
      absent,
      late,
      excused: Math.floor(absent * 0.3),
    });
  });

  return records;
};

const StudentAttendance = ({ studentId, studentName }) => {
  const [selectedMonth, setSelectedMonth] = useState('all');
  
  const attendanceData = useMemo(() => {
    return generateMockAttendance(studentId);
  }, [studentId]);

  const attendanceByMonth = useMemo(() => {
    if (selectedMonth === 'all') return attendanceData;
    return attendanceData.filter(d => d.month === selectedMonth);
  }, [attendanceData, selectedMonth]);

  const totals = useMemo(() => {
    return attendanceByMonth.reduce((acc, curr) => ({
      schoolDays: acc.schoolDays + curr.schoolDays,
      present: acc.present + curr.present,
      absent: acc.absent + curr.absent,
      late: acc.late + curr.late,
      excused: acc.excused + curr.excused,
    }), { schoolDays: 0, present: 0, absent: 0, late: 0, excused: 0 });
  }, [attendanceByMonth]);

  const attendanceRate = totals.schoolDays > 0 
    ? ((totals.present / totals.schoolDays) * 100).toFixed(1)
    : 0;

  const pieChartData = {
    labels: ['Có mặt', 'Vắng có phép', 'Vắng không phép'],
    datasets: [
      {
        data: [totals.present, totals.excused, totals.absent - totals.excused],
        backgroundColor: [
          'rgba(34, 197, 94, 0.85)',
          'rgba(245, 158, 11, 0.85)',
          'rgba(244, 63, 94, 0.85)',
        ],
        borderWidth: 0,
      },
    ],
  };

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 16,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 12 },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: function(context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = total > 0 ? ((context.raw / totals.schoolDays) * 100).toFixed(1) : 0;
            return `${context.label}: ${context.raw} (${percentage}%)`;
          }
        }
      },
    },
  };

  const renderCalendarDays = (monthData) => {
    const year = parseInt(monthData.month.split('-')[0]);
    const month = parseInt(monthData.month.split('-')[1]) - 1;
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const absentDays = new Set();
    let absentCount = 0;
    for (let i = 0; i < monthData.absent; i++) {
      let day;
      do {
        day = Math.floor(Math.random() * daysInMonth) + 1;
      } while (absentDays.has(day));
      absentDays.add(day);
      absentCount++;
    }

    const lateDays = new Set();
    let lateCount = 0;
    for (let i = 0; i < monthData.late; i++) {
      let day;
      do {
        day = Math.floor(Math.random() * daysInMonth) + 1;
      } while (lateDays.has(day) || absentDays.has(day));
      lateDays.add(day);
      lateCount++;
    }

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      if (absentDays.has(d)) {
        days.push({ day: d, status: 'absent' });
      } else if (lateDays.has(d)) {
        days.push({ day: d, status: 'late' });
      } else {
        days.push({ day: d, status: 'present' });
      }
    }

    return days;
  };

  return (
    <div className={styles.attendanceContainer}>
      <div className={styles.statsRow}>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}>
              <CheckCircleIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Tỷ lệ điểm danh</span>
              <span className={styles.statValue}>{attendanceRate}%</span>
            </div>
          </Card.Body>
        </Card>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
              <CalendarIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Số ngày đi học</span>
              <span className={styles.statValue}>{totals.schoolDays}</span>
            </div>
          </Card.Body>
        </Card>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e' }}>
              <XCircleIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Số ngày vắng</span>
              <span className={styles.statValue}>{totals.absent}</span>
            </div>
          </Card.Body>
        </Card>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
              <ClockIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Số lần đi muộn</span>
              <span className={styles.statValue}>{totals.late}</span>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className={styles.contentRow}>
        <Card className={styles.chartCard}>
          <Card.Header className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Biểu đồ điểm danh</h3>
          </Card.Header>
          <Card.Body className={styles.chartBody}>
            <div className={styles.chartWrapper}>
              <Pie data={pieChartData} options={pieChartOptions} />
            </div>
            <div className={styles.legendList}>
              <div className={styles.legendItem}>
                <span className={styles.legendDot} style={{ backgroundColor: '#22c55e' }}></span>
                <span className={styles.legendLabel}>Có mặt: {totals.present} ngày</span>
              </div>
              <div className={styles.legendItem}>
                <span className={styles.legendDot} style={{ backgroundColor: '#f59e0b' }}></span>
                <span className={styles.legendLabel}>Vắng có phép: {totals.excused} ngày</span>
              </div>
              <div className={styles.legendItem}>
                <span className={styles.legendDot} style={{ backgroundColor: '#f43f5e' }}></span>
                <span className={styles.legendLabel}>Vắng không phép: {totals.absent - totals.excused} ngày</span>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card className={styles.tableCard}>
          <Card.Header className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Bảng điểm danh theo tháng</h3>
          </Card.Header>
          <Card.Body className={styles.tableBody}>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Tháng</th>
                    <th>Số ngày học</th>
                    <th>Có mặt</th>
                    <th>Vắng</th>
                    <th>Đi muộn</th>
                    <th>Tỷ lệ</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceData.map((data) => {
                    const rate = data.schoolDays > 0 ? ((data.present / data.schoolDays) * 100).toFixed(1) : 0;
                    return (
                      <tr key={data.month}>
                        <td>{data.monthName}</td>
                        <td>{data.schoolDays}</td>
                        <td className={styles.presentCell}>{data.present}</td>
                        <td className={styles.absentCell}>{data.absent}</td>
                        <td className={styles.lateCell}>{data.late}</td>
                        <td>
                          <Badge variant={rate >= 95 ? 'success' : rate >= 85 ? 'warning' : 'danger'}>
                            {rate}%
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card.Body>
        </Card>
      </div>

      <Card className={styles.calendarCard}>
        <Card.Header className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Lịch điểm danh</h3>
          <div className={styles.monthSelector}>
            <select 
              value={selectedMonth} 
              onChange={(e) => setSelectedMonth(e.target.value)}
              className={styles.monthSelect}
            >
              <option value="all">Tất cả tháng</option>
              {attendanceData.map((data) => (
                <option key={data.month} value={data.month}>{data.monthName}</option>
              ))}
            </select>
          </div>
        </Card.Header>
        <Card.Body className={styles.calendarBody}>
          {attendanceByMonth.map((monthData) => (
            <div key={monthData.month} className={styles.calendarMonth}>
              <h4 className={styles.calendarMonthTitle}>{monthData.monthName}</h4>
              <div className={styles.calendarWeekdays}>
                <span>CN</span>
                <span>T2</span>
                <span>T3</span>
                <span>T4</span>
                <span>T5</span>
                <span>T6</span>
                <span>T7</span>
              </div>
              <div className={styles.calendarDays}>
                {renderCalendarDays(monthData).map((day, index) => (
                  <div 
                    key={index} 
                    className={`${styles.calendarDay} ${day ? styles[day.status] : styles.empty}`}
                  >
                    {day ? day.day : ''}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className={styles.calendarLegend}>
            <div className={styles.legendItem}>
              <span className={styles.legendDot} style={{ backgroundColor: '#22c55e' }}></span>
              <span>Có mặt</span>
            </div>
            <div className={styles.legendItem}>
              <span className={styles.legendDot} style={{ backgroundColor: '#f59e0b' }}></span>
              <span>Đi muộn</span>
            </div>
            <div className={styles.legendItem}>
              <span className={styles.legendDot} style={{ backgroundColor: '#f43f5e' }}></span>
              <span>Vắng</span>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default StudentAttendance;
