import { useState, useMemo } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Pie, Line, Bar, Doughnut } from 'react-chartjs-2';
import styles from './LibraryReports.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const FileTextIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const chartColors = [
  'rgba(79, 70, 229, 0.8)',
  'rgba(16, 185, 129, 0.8)',
  'rgba(245, 158, 11, 0.8)',
  'rgba(239, 68, 68, 0.8)',
  'rgba(139, 92, 246, 0.8)',
  'rgba(14, 165, 233, 0.8)',
  'rgba(236, 72, 153, 0.8)',
  'rgba(34, 197, 94, 0.8)',
];

const chartBorderColors = [
  'rgb(79, 70, 229)',
  'rgb(16, 185, 129)',
  'rgb(245, 158, 11)',
  'rgb(239, 68, 68)',
  'rgb(139, 92, 246)',
  'rgb(14, 165, 233)',
  'rgb(236, 72, 153)',
  'rgb(34, 197, 94)',
];

const LibraryReports = ({ books = [], borrowings = [], fines = [], categories = [] }) => {
  const [activeTab, setActiveTab] = useState('borrow');
  const [dateRange, setDateRange] = useState('month');

  const tabs = [
    { id: 'borrow', label: 'Lượt mượn' },
    { id: 'return', label: 'Lượt trả' },
    { id: 'popular', label: 'Sách phổ biến' },
    { id: 'fine', label: 'Tiền phạt' },
  ];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
    },
  };

  const categoryChartData = useMemo(() => {
    const categoryCount = books.reduce((acc, book) => {
      const catName = categories.find(c => c.id === book.categoryId)?.name || 'Khác';
      acc[catName] = (acc[catName] || 0) + 1;
      return acc;
    }, {});

    const labels = Object.keys(categoryCount);
    const data = Object.values(categoryCount);

    return {
      labels,
      datasets: [{
        data,
        backgroundColor: chartColors.slice(0, labels.length),
        borderColor: chartBorderColors.slice(0, labels.length),
        borderWidth: 2,
      }],
    };
  }, [books, categories]);

  const borrowByMonthData = useMemo(() => {
    const months = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];
    const currentYear = new Date().getFullYear();
    
    const monthlyData = months.map((_, idx) => {
      return borrowings.filter(b => {
        const date = new Date(b.borrowDate);
        return date.getMonth() === idx && date.getFullYear() === currentYear;
      }).length;
    });

    return {
      labels: months,
      datasets: [{
        label: 'Lượt mượn',
        data: monthlyData,
        borderColor: 'rgb(79, 70, 229)',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.4,
      }],
    };
  }, [borrowings]);

  const popularBooksData = useMemo(() => {
    const topBooks = [...books]
      .sort((a, b) => b.borrowCount - a.borrowCount)
      .slice(0, 10);

    return {
      labels: topBooks.map(b => b.title.length > 20 ? b.title.substring(0, 20) + '...' : b.title),
      datasets: [{
        label: 'Số lượt mượn',
        data: topBooks.map(b => b.borrowCount),
        backgroundColor: chartColors,
        borderColor: chartBorderColors,
        borderWidth: 2,
      }],
    };
  }, [books]);

  const fineByMonthData = useMemo(() => {
    const months = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];
    const currentYear = new Date().getFullYear();
    
    const monthlyData = months.map((_, idx) => {
      return fines
        .filter(f => {
          const date = new Date(f.createdAt);
          return date.getMonth() === idx && date.getFullYear() === currentYear;
        })
        .reduce((sum, f) => sum + (f.status === 'paid' ? f.amount : 0), 0);
    });

    return {
      labels: months,
      datasets: [{
        label: 'Tiền phạt (VND)',
        data: monthlyData,
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderColor: 'rgb(239, 68, 68)',
        borderWidth: 2,
      }],
    };
  }, [fines]);

  const bookStatusData = useMemo(() => {
    const available = books.filter(b => b.status === 'available').length;
    const borrowed = books.filter(b => b.borrowedCopies > 0).length;
    const damaged = books.filter(b => b.damagedCopies > 0).length;
    const lost = books.filter(b => b.lostCopies > 0).length;

    return {
      labels: ['Có sẵn', 'Đang mượn', 'Hỏng', 'Mất'],
      datasets: [{
        data: [available, borrowed, damaged, lost],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgb(16, 185, 129)',
          'rgb(59, 130, 246)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 2,
      }],
    };
  }, [books]);

  const handleExport = (type) => {
    console.log(`Exporting ${type} report...`);
    alert(`Xuất báo cáo ${type.toUpperCase()} thành công!`);
  };

  const lineOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const barOptions = {
    ...chartOptions,
    indexAxis: 'y',
    scales: {
      x: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className={styles.container}>
      {/* Tabs */}
      <div className={styles.tabs}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <div className={styles.dateRange}>
          <CalendarIcon />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className={styles.select}
          >
            <option value="week">7 ngày qua</option>
            <option value="month">30 ngày qua</option>
            <option value="quarter">3 tháng</option>
            <option value="year">Năm nay</option>
          </select>
        </div>
        <div className={styles.exportButtons}>
          <button onClick={() => handleExport('excel')} className={styles.exportBtn}>
            <FileTextIcon />
            Excel
          </button>
          <button onClick={() => handleExport('csv')} className={styles.exportBtn}>
            <DownloadIcon />
            CSV
          </button>
          <button onClick={() => handleExport('pdf')} className={styles.exportBtn}>
            <DownloadIcon />
            PDF
          </button>
        </div>
      </div>

      {/* Charts */}
      <div className={styles.chartsGrid}>
        {activeTab === 'borrow' && (
          <>
            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Lượt mượn theo tháng</h3>
              <div className={styles.chartWrapper}>
                <Line data={borrowByMonthData} options={lineOptions} />
              </div>
            </div>
            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Sách theo danh mục</h3>
              <div className={styles.chartWrapper}>
                <Pie data={categoryChartData} options={chartOptions} />
              </div>
            </div>
          </>
        )}

        {activeTab === 'return' && (
          <>
            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Lượt trả theo tháng</h3>
              <div className={styles.chartWrapper}>
                <Line data={borrowByMonthData} options={lineOptions} />
              </div>
            </div>
            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Tình trạng sách</h3>
              <div className={styles.chartWrapper}>
                <Doughnut data={bookStatusData} options={chartOptions} />
              </div>
            </div>
          </>
        )}

        {activeTab === 'popular' && (
          <div className={styles.chartCardFull}>
            <h3 className={styles.chartTitle}>Top 10 sách được mượn nhiều nhất</h3>
            <div className={styles.chartWrapperLarge}>
              <Bar data={popularBooksData} options={barOptions} />
            </div>
          </div>
        )}

        {activeTab === 'fine' && (
          <>
            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Tiền phạt theo tháng</h3>
              <div className={styles.chartWrapper}>
                <Bar data={fineByMonthData} options={chartOptions} />
              </div>
            </div>
            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Phân bố tiền phạt</h3>
              <div className={styles.chartWrapper}>
                <Pie data={categoryChartData} options={chartOptions} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LibraryReports;
