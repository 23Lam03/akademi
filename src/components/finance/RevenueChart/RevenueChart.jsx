import { useState, useMemo } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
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
import styles from './RevenueChart.module.css';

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

// Icons
const LineChartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 3v18h18"/>
    <path d="M18 17V9"/>
    <path d="M13 17V5"/>
    <path d="M8 17v-3"/>
  </svg>
);

const BarChartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const DoughnutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>
    <path d="M22 12A10 10 0 0 0 12 2v10z"/>
  </svg>
);

const RevenueChart = ({ revenue = [] }) => {
  const [activeTab, setActiveTab] = useState('line');

  const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
  const grades = ['Khối 10', 'Khối 11', 'Khối 12', 'Bổ túc'];

  // Process monthly revenue data
  const monthlyData = useMemo(() => {
    const data = new Array(12).fill(0);
    revenue.forEach((r) => {
      if (r.status === 'completed') {
        const month = new Date(r.date).getMonth();
        data[month] += r.amount;
      }
    });
    return data;
  }, [revenue]);

  // Process grade revenue data
  const gradeData = useMemo(() => {
    const data = {
      grade10: 0,
      grade11: 0,
      grade12: 0,
      supplementary: 0,
    };
    
    revenue.forEach((r) => {
      if (r.status === 'completed' && r.studentId) {
        const grade = parseInt(r.studentId.replace('hs', ''));
        if (grade <= 30) data.grade10 += r.amount;
        else if (grade <= 60) data.grade11 += r.amount;
        else if (grade <= 90) data.grade12 += r.amount;
        else data.supplementary += r.amount;
      }
    });
    
    return [data.grade10, data.grade11, data.grade12, data.supplementary];
  }, [revenue]);

  // Process tuition ratio data
  const tuitionRatio = useMemo(() => {
    let paid = 0;
    let unpaid = 0;
    revenue.forEach((r) => {
      if (r.category === 'tuition') {
        if (r.status === 'completed') paid += r.amount;
        else unpaid += r.amount;
      }
    });
    return [paid, unpaid];
  }, [revenue]);

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 14,
        },
        bodyFont: {
          size: 13,
        },
        callbacks: {
          label: (context) => {
            const value = context.raw;
            return new Intl.NumberFormat('vi-VN', {
              style: 'currency',
              currency: 'VND',
              minimumFractionDigits: 0,
            }).format(value);
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => {
            if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
            if (value >= 1000000) return `${(value / 1000000).toFixed(0)}M`;
            if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
            return value;
          },
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        callbacks: {
          label: (context) => {
            const value = context.raw;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${new Intl.NumberFormat('vi-VN', {
              style: 'currency',
              currency: 'VND',
              minimumFractionDigits: 0,
            }).format(value)} (${percentage}%)`;
          },
        },
      },
    },
  };

  // Line chart data
  const lineChartData = {
    labels: months,
    datasets: [
      {
        label: 'Doanh thu',
        data: monthlyData,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  // Bar chart data
  const barChartData = {
    labels: grades,
    datasets: [
      {
        label: 'Học phí theo khối',
        data: gradeData,
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(245, 158, 11, 0.8)',
        ],
        borderRadius: 6,
      },
    ],
  };

  // Doughnut chart data
  const doughnutChartData = {
    labels: ['Đã thu', 'Chưa thu'],
    datasets: [
      {
        data: tuitionRatio,
        backgroundColor: ['#10B981', '#EF4444'],
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const tabs = [
    { id: 'line', label: 'Theo tháng', icon: <LineChartIcon /> },
    { id: 'bar', label: 'Theo khối', icon: <BarChartIcon /> },
    { id: 'doughnut', label: 'Tỷ lệ', icon: <DoughnutIcon /> },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Biểu đồ doanh thu</h3>
        <div className={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={styles.chartContainer}>
        {activeTab === 'line' && <Line data={lineChartData} options={chartOptions} />}
        {activeTab === 'bar' && <Bar data={barChartData} options={chartOptions} />}
        {activeTab === 'doughnut' && <Doughnut data={doughnutChartData} options={doughnutOptions} />}
      </div>
    </div>
  );
};

export default RevenueChart;
