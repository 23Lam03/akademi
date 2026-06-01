import { useState, useMemo } from 'react';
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
import styles from './ExpenseChart.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

// Icons
const PieChartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>
    <path d="M22 12A10 10 0 0 0 12 2v10z"/>
  </svg>
);

const BarChartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const TableIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18"/>
  </svg>
);

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const ExpenseChart = ({ expenses = [] }) => {
  const [activeTab, setActiveTab] = useState('pie');

  const categories = ['salary', 'equipment', 'facility', 'library', 'event', 'other'];
  const categoryLabels = {
    salary: 'Lương',
    equipment: 'Thiết bị',
    facility: 'Cơ sở vật chất',
    library: 'Thư viện',
    event: 'Sự kiện',
    other: 'Khác',
  };
  const categoryColors = {
    salary: '#3B82F6',
    equipment: '#8B5CF6',
    facility: '#10B981',
    library: '#F59E0B',
    event: '#EC4899',
    other: '#6B7280',
  };

  // Process category data
  const categoryData = useMemo(() => {
    const data = {};
    categories.forEach((cat) => {
      data[cat] = 0;
    });
    
    expenses.forEach((e) => {
      if (e.status === 'completed' && data[e.category] !== undefined) {
        data[e.category] += e.amount;
      }
    });
    
    return categories.map((cat) => data[cat]);
  }, [expenses]);

  // Process monthly data
  const monthlyData = useMemo(() => {
    const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    const data = new Array(12).fill(0);
    
    expenses.forEach((e) => {
      if (e.status === 'completed') {
        const month = new Date(e.date).getMonth();
        data[month] += e.amount;
      }
    });
    
    return { months, data };
  }, [expenses]);

  // Pie chart data
  const pieChartData = {
    labels: categories.map((cat) => categoryLabels[cat]),
    datasets: [
      {
        data: categoryData,
        backgroundColor: categories.map((cat) => categoryColors[cat]),
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  // Bar chart data
  const barChartData = {
    labels: monthlyData.months,
    datasets: [
      {
        label: 'Chi phí',
        data: monthlyData.data,
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderRadius: 6,
      },
    ],
  };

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
            if (value >= 1000000) return `${(value / 1000000).toFixed(0)}M`;
            if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
            return value;
          },
        },
      },
    },
  };

  const totalExpense = categoryData.reduce((sum, val) => sum + val, 0);

  // Expense breakdown table data
  const breakdownData = categories.map((cat, index) => ({
    category: categoryLabels[cat],
    amount: categoryData[index],
    percentage: totalExpense > 0 ? ((categoryData[index] / totalExpense) * 100).toFixed(1) : 0,
    color: categoryColors[cat],
  })).sort((a, b) => b.amount - a.amount);

  const tabs = [
    { id: 'pie', label: 'Theo danh mục', icon: <PieChartIcon /> },
    { id: 'bar', label: 'Theo tháng', icon: <BarChartIcon /> },
    { id: 'table', label: 'Chi tiết', icon: <TableIcon /> },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Biểu đồ chi phí</h3>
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
      
      {activeTab === 'pie' && (
        <div className={styles.chartContainer}>
          <Pie data={pieChartData} options={chartOptions} />
        </div>
      )}
      
      {activeTab === 'bar' && (
        <div className={styles.chartContainer}>
          <Bar data={barChartData} options={chartOptions} />
        </div>
      )}
      
      {activeTab === 'table' && (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Danh mục</th>
                <th>Số tiền</th>
                <th>Tỷ lệ</th>
              </tr>
            </thead>
            <tbody>
              {breakdownData.map((row, index) => (
                <tr key={index}>
                  <td>
                    <div className={styles.categoryCell}>
                      <span className={styles.colorDot} style={{ backgroundColor: row.color }} />
                      <span>{row.category}</span>
                    </div>
                  </td>
                  <td className={styles.amountCell}>{formatCurrency(row.amount)}</td>
                  <td>
                    <div className={styles.percentageCell}>
                      <div className={styles.progressBar}>
                        <div 
                          className={styles.progressFill} 
                          style={{ width: `${row.percentage}%`, backgroundColor: row.color }}
                        />
                      </div>
                      <span>{row.percentage}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td><strong>Tổng cộng</strong></td>
                <td className={styles.amountCell}><strong>{formatCurrency(totalExpense)}</strong></td>
                <td><strong>100%</strong></td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
};

export default ExpenseChart;
