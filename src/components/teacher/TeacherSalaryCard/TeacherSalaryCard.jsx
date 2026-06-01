import { useMemo } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler
} from 'chart.js';
import Badge from '../../ui/Badge';
import styles from './TeacherSalaryCard.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement,
  ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler);

const TeacherSalaryCard = ({ salaries = [], teacher }) => {
  const currentMonthSalary = salaries[0] || {};

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
    }).format(amount || 0);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'paid':
        return <Badge variant="success" size="sm">Đã thanh toán</Badge>;
      case 'pending':
        return <Badge variant="warning" size="sm">Chờ thanh toán</Badge>;
      case 'processing':
        return <Badge variant="info" size="sm">Đang xử lý</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

  const monthlyData = useMemo(() => {
    const last12Months = salaries.slice(0, 12);
    return {
      labels: last12Months.map(s => `T${new Date(s.month).getMonth() + 1}`),
      datasets: [
        {
          label: 'Thực nhận',
          data: last12Months.map(s => s.netSalary || 0),
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4,
        },
      ],
    };
  }, [salaries]);

  const quarterlyData = useMemo(() => {
    const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
    const quarterlySalaries = [0, 0, 0, 0];
    salaries.forEach(s => {
      const month = new Date(s.month).getMonth();
      const quarter = Math.floor(month / 3);
      quarterlySalaries[quarter] += s.netSalary || 0;
    });
    return {
      labels: quarters,
      datasets: [
        {
          label: 'Thu nhập theo quý',
          data: quarterlySalaries,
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
  }, [salaries]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => formatCurrency(context.raw),
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => formatCurrency(value),
        },
      },
    },
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
          Bảng lương
        </h3>
        {teacher && (
          <span className={styles.teacherName}>{teacher.fullName}</span>
        )}
      </div>

      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Lương cơ bản</span>
          <span className={styles.kpiValue}>{formatCurrency(currentMonthSalary.baseSalary)}</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Tổng phụ cấp</span>
          <span className={styles.kpiValueGreen}>{formatCurrency(currentMonthSalary.allowances)}</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Tổng thưởng</span>
          <span className={styles.kpiValueGreen}>{formatCurrency(currentMonthSalary.bonus)}</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Tổng khấu trừ</span>
          <span className={styles.kpiValueRed}>{formatCurrency(currentMonthSalary.deductions)}</span>
        </div>
        <div className={`${styles.kpiCard} ${styles.kpiHighlight}`}>
          <span className={styles.kpiLabel}>Thực nhận tháng này</span>
          <span className={styles.kpiValuePrimary}>{formatCurrency(currentMonthSalary.netSalary)}</span>
          {getStatusBadge(currentMonthSalary.status)}
        </div>
      </div>

      <div className={styles.chartsGrid}>
        <div className={styles.chartContainer}>
          <h4 className={styles.chartTitle}>Thu nhập 12 tháng gần nhất</h4>
          <div className={styles.chartWrapper}>
            <Line data={monthlyData} options={chartOptions} />
          </div>
        </div>
        <div className={styles.chartContainer}>
          <h4 className={styles.chartTitle}>So sánh theo quý</h4>
          <div className={styles.chartWrapper}>
            <Bar data={quarterlyData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className={styles.tableSection}>
        <h4 className={styles.tableTitle}>Lịch sử lương</h4>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Tháng</th>
                <th>Lương CB</th>
                <th>Phụ cấp</th>
                <th>Thưởng</th>
                <th>Khấu trừ</th>
                <th>Thực nhận</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {salaries.length > 0 ? (
                salaries.map((salary, index) => (
                  <tr key={index}>
                    <td>{new Date(salary.month).toLocaleDateString('vi-VN', { month: '2-digit', year: 'numeric' })}</td>
                    <td>{formatCurrency(salary.baseSalary)}</td>
                    <td>{formatCurrency(salary.allowances)}</td>
                    <td>{formatCurrency(salary.bonus)}</td>
                    <td>{formatCurrency(salary.deductions)}</td>
                    <td className={styles.netSalary}>{formatCurrency(salary.netSalary)}</td>
                    <td>{getStatusBadge(salary.status)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className={styles.emptyRow}>Không có dữ liệu</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeacherSalaryCard;
