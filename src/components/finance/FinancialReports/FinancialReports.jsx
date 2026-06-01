import { useState, useMemo } from 'react';
import { Line, Bar, Pie } from 'react-chartjs-2';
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
} from 'chart.js';
import styles from './FinancialReports.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

// Icons
const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const FileTextIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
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

const FinancialReports = ({ revenue = [], expenses = [], debts = [] }) => {
  const [activeTab, setActiveTab] = useState('revenue');
  const [dateRange, setDateRange] = useState('month');

  const tabs = [
    { id: 'revenue', label: 'Doanh thu' },
    { id: 'expense', label: 'Chi phí' },
    { id: 'profit', label: 'Lợi nhuận' },
    { id: 'debt', label: 'Công nợ' },
  ];

  // Process data based on date range
  const processedData = useMemo(() => {
    const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    
    const revenueByMonth = new Array(12).fill(0);
    const expenseByMonth = new Array(12).fill(0);
    
    revenue.forEach((r) => {
      if (r.status === 'completed') {
        const month = new Date(r.date).getMonth();
        revenueByMonth[month] += r.amount;
      }
    });
    
    expenses.forEach((e) => {
      if (e.status === 'completed') {
        const month = new Date(e.date).getMonth();
        expenseByMonth[month] += e.amount;
      }
    });
    
    const profitByMonth = revenueByMonth.map((rev, i) => rev - expenseByMonth[i]);
    
    return { months, revenueByMonth, expenseByMonth, profitByMonth };
  }, [revenue, expenses]);

  // Debt summary
  const debtSummary = useMemo(() => {
    const overdueDebts = debts.filter(d => d.status === 'overdue');
    const dueSoonDebts = debts.filter(d => d.status === 'due_soon');
    const paidDebts = debts.filter(d => d.status === 'paid');
    
    const totalOverdue = overdueDebts.reduce((sum, d) => sum + d.remainingAmount, 0);
    const totalDueSoon = dueSoonDebts.reduce((sum, d) => sum + d.remainingAmount, 0);
    const totalPaid = paidDebts.reduce((sum, d) => sum + d.amount, 0);
    
    return { overdueDebts, dueSoonDebts, paidDebts, totalOverdue, totalDueSoon, totalPaid };
  }, [debts]);

  const totalRevenue = processedData.revenueByMonth.reduce((sum, val) => sum + val, 0);
  const totalExpense = processedData.expenseByMonth.reduce((sum, val) => sum + val, 0);
  const totalProfit = totalRevenue - totalExpense;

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
        callbacks: {
          label: (context) => formatCurrency(context.raw),
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
      },
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => {
            if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
            if (value >= 1000000) return `${(value / 1000000).toFixed(0)}M`;
            return value;
          },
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
        labels: { usePointStyle: true, padding: 20 },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        callbacks: {
          label: (context) => `${context.label}: ${formatCurrency(context.raw)}`,
        },
      },
    },
  };

  const lineChartData = {
    labels: processedData.months,
    datasets: [
      {
        label: 'Doanh thu',
        data: processedData.revenueByMonth,
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Chi phí',
        data: processedData.expenseByMonth,
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const profitChartData = {
    labels: processedData.months,
    datasets: [
      {
        label: 'Lợi nhuận',
        data: processedData.profitByMonth,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const expenseChartData = {
    labels: processedData.months,
    datasets: [
      {
        label: 'Chi phí',
        data: processedData.expenseByMonth,
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderRadius: 6,
      },
    ],
  };

  const debtChartData = {
    labels: ['Quá hạn', 'Sắp đến hạn', 'Đã thanh toán'],
    datasets: [
      {
        data: [debtSummary.totalOverdue, debtSummary.totalDueSoon, debtSummary.totalPaid],
        backgroundColor: ['#EF4444', '#F59E0B', '#10B981'],
        borderWidth: 0,
      },
    ],
  };

  const handleExport = (type) => {
    console.log(`Exporting ${type} report...`);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'revenue':
        return (
          <div className={styles.content}>
            <div className={styles.summary}>
              <div className={styles.summaryCard}>
                <span className={styles.summaryLabel}>Tổng doanh thu</span>
                <span className={styles.summaryValue}>{formatCurrency(totalRevenue)}</span>
              </div>
            </div>
            <div className={styles.chartWrapper}>
              <Line data={lineChartData} options={chartOptions} />
            </div>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Tháng</th>
                    <th>Doanh thu</th>
                  </tr>
                </thead>
                <tbody>
                  {processedData.months.map((month, index) => (
                    <tr key={month}>
                      <td>{month}</td>
                      <td>{formatCurrency(processedData.revenueByMonth[index])}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td><strong>Tổng cộng</strong></td>
                    <td><strong>{formatCurrency(totalRevenue)}</strong></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        );
      
      case 'expense':
        return (
          <div className={styles.content}>
            <div className={styles.summary}>
              <div className={styles.summaryCard}>
                <span className={styles.summaryLabel}>Tổng chi phí</span>
                <span className={styles.summaryValue}>{formatCurrency(totalExpense)}</span>
              </div>
            </div>
            <div className={styles.chartWrapper}>
              <Bar data={expenseChartData} options={chartOptions} />
            </div>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Tháng</th>
                    <th>Chi phí</th>
                  </tr>
                </thead>
                <tbody>
                  {processedData.months.map((month, index) => (
                    <tr key={month}>
                      <td>{month}</td>
                      <td>{formatCurrency(processedData.expenseByMonth[index])}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td><strong>Tổng cộng</strong></td>
                    <td><strong>{formatCurrency(totalExpense)}</strong></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        );
      
      case 'profit':
        return (
          <div className={styles.content}>
            <div className={styles.summary}>
              <div className={styles.summaryCard}>
                <span className={styles.summaryLabel}>Tổng lợi nhuận</span>
                <span className={`${styles.summaryValue} ${totalProfit >= 0 ? styles.positive : styles.negative}`}>
                  {formatCurrency(totalProfit)}
                </span>
              </div>
            </div>
            <div className={styles.chartWrapper}>
              <Line data={profitChartData} options={chartOptions} />
            </div>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Tháng</th>
                    <th>Doanh thu</th>
                    <th>Chi phí</th>
                    <th>Lợi nhuận</th>
                  </tr>
                </thead>
                <tbody>
                  {processedData.months.map((month, index) => (
                    <tr key={month}>
                      <td>{month}</td>
                      <td>{formatCurrency(processedData.revenueByMonth[index])}</td>
                      <td>{formatCurrency(processedData.expenseByMonth[index])}</td>
                      <td className={processedData.profitByMonth[index] >= 0 ? styles.positive : styles.negative}>
                        {formatCurrency(processedData.profitByMonth[index])}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td><strong>Tổng cộng</strong></td>
                    <td><strong>{formatCurrency(totalRevenue)}</strong></td>
                    <td><strong>{formatCurrency(totalExpense)}</strong></td>
                    <td className={totalProfit >= 0 ? styles.positive : styles.negative}>
                      <strong>{formatCurrency(totalProfit)}</strong>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        );
      
      case 'debt':
        return (
          <div className={styles.content}>
            <div className={styles.summaryGrid}>
              <div className={`${styles.summaryCard} ${styles.danger}`}>
                <span className={styles.summaryLabel}>Nợ quá hạn</span>
                <span className={styles.summaryValue}>{formatCurrency(debtSummary.totalOverdue)}</span>
                <span className={styles.summaryCount}>{debtSummary.overdueDebts.length} khoản</span>
              </div>
              <div className={`${styles.summaryCard} ${styles.warning}`}>
                <span className={styles.summaryLabel}>Nợ sắp đến hạn</span>
                <span className={styles.summaryValue}>{formatCurrency(debtSummary.totalDueSoon)}</span>
                <span className={styles.summaryCount}>{debtSummary.dueSoonDebts.length} khoản</span>
              </div>
              <div className={`${styles.summaryCard} ${styles.success}`}>
                <span className={styles.summaryLabel}>Đã thanh toán</span>
                <span className={styles.summaryValue}>{formatCurrency(debtSummary.totalPaid)}</span>
                <span className={styles.summaryCount}>{debtSummary.paidDebts.length} khoản</span>
              </div>
            </div>
            <div className={styles.chartWrapper}>
              <Pie data={debtChartData} options={pieOptions} />
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Báo cáo tài chính</h3>
        <div className={styles.actions}>
          <div className={styles.dateSelector}>
            <CalendarIcon />
            <select 
              value={dateRange} 
              onChange={(e) => setDateRange(e.target.value)}
              className={styles.select}
            >
              <option value="month">Theo tháng</option>
              <option value="quarter">Theo quý</option>
              <option value="year">Theo năm</option>
            </select>
          </div>
          <div className={styles.exportButtons}>
            <button className={styles.exportBtn} onClick={() => handleExport('excel')}>
              <FileTextIcon />
              <span>Excel</span>
            </button>
            <button className={styles.exportBtn} onClick={() => handleExport('pdf')}>
              <FileTextIcon />
              <span>PDF</span>
            </button>
            <button className={styles.exportBtn} onClick={() => handleExport('csv')}>
              <DownloadIcon />
              <span>CSV</span>
            </button>
          </div>
        </div>
      </div>
      
      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      {renderContent()}
    </div>
  );
};

export default FinancialReports;
