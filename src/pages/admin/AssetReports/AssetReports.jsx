import { useState, useMemo } from 'react';
import AdminLayout from '../../../components/layout/AdminLayout/AdminLayout';
import { mockAssets } from '../../../data/mock/mockAssets';
import { mockMaintenance } from '../../../data/mock/mockMaintenance';
import { mockInventory } from '../../../data/mock/mockInventory';
import { mockAssetReports } from '../../../data/mock/mockAssetReports';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import styles from './AssetReports.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const reportTypes = [
  { id: 'asset_summary', label: 'Tài sản' },
  { id: 'depreciation', label: 'Khấu hao' },
  { id: 'maintenance', label: 'Bảo trì' },
  { id: 'inventory', label: 'Kiểm kê' },
];

const dateRanges = [
  { id: 'today', label: 'Hôm nay' },
  { id: 'month', label: 'Tháng' },
  { id: 'quarter', label: 'Quý' },
  { id: 'year', label: 'Năm' },
  { id: 'custom', label: 'Tùy chỉnh' },
];

const PrinterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9"/>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <rect x="6" y="14" width="12" height="8"/>
  </svg>
);

const FileTextIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const GridIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);

const AssetReports = () => {
  const [activeTab, setActiveTab] = useState('asset_summary');
  const [dateRange, setDateRange] = useState('month');

  const assetsByCategory = useMemo(() => {
    const cats = {};
    mockAssets.forEach(a => {
      cats[a.category] = (cats[a.category] || 0) + 1;
    });
    return cats;
  }, []);

  const totalValue = useMemo(() => mockAssets.reduce((s, a) => s + a.purchasePrice, 0), []);
  const totalDepreciation = useMemo(() => {
    const now = new Date();
    return mockAssets.reduce((s, a) => {
      const age = (now - new Date(a.purchaseDate)) / (1000 * 60 * 60 * 24 * 365);
      const dep = a.purchasePrice * Math.min(age * 0.1, 1);
      return s + dep;
    }, 0);
  }, []);

  const maintenanceCostByMonth = useMemo(() => {
    const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    const costs = new Array(12).fill(0);
    mockMaintenance.forEach(m => {
      if (m.status === 'completed' && m.cost) {
        const month = new Date(m.completedDate || m.requestDate).getMonth();
        costs[month] += m.cost;
      }
    });
    return { labels: months, data: costs };
  }, []);

  const statusCounts = useMemo(() => {
    const counts = { in_use: 0, available: 0, maintenance: 0, broken: 0, disposed: 0 };
    mockAssets.forEach(a => { counts[a.status] = (counts[a.status] || 0) + 1; });
    return counts;
  }, []);

  const categoryChartData = {
    labels: Object.keys(assetsByCategory).map(k => k.charAt(0).toUpperCase() + k.slice(1)),
    datasets: [{ data: Object.values(assetsByCategory), backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'], borderWidth: 0 }],
  };

  const depreciationChartData = {
    labels: mockAssets.slice(0, 10).map(a => a.name.substring(0, 15)),
    datasets: [
      { label: 'Giá mua', data: mockAssets.slice(0, 10).map(a => a.purchasePrice), backgroundColor: '#3b82f6' },
      { label: 'Giá trị hiện tại', data: mockAssets.slice(0, 10).map(a => {
        const age = (new Date() - new Date(a.purchaseDate)) / (1000 * 60 * 60 * 24 * 365);
        return Math.round(a.purchasePrice * Math.max(1 - age * 0.1, 0.1));
      }), backgroundColor: '#10b981' },
    ],
  };

  const maintenanceChartData = {
    labels: maintenanceCostByMonth.labels,
    datasets: [{ label: 'Chi phí bảo trì (VNĐ)', data: maintenanceCostByMonth.data, borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.1)', fill: true, tension: 0.4 }],
  };

  const statusChartData = {
    labels: ['Đang sử dụng', 'Có sẵn', 'Bảo trì', 'Hỏng', 'Thanh lý'],
    datasets: [{ data: [statusCounts.in_use, statusCounts.available, statusCounts.maintenance, statusCounts.broken, statusCounts.disposed], backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#6b7280'], borderWidth: 0 }],
  };

  const chartOptions = { responsive: true, plugins: { legend: { position: 'bottom' } }, maintainAspectRatio: false };

  const handleExport = (type) => {
    alert(`Đang xuất báo cáo dạng ${type.toUpperCase()}...`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Báo cáo tài sản</h1>
            <p className={styles.subtitle}>Thống kê và báo cáo tài sản trường học</p>
          </div>
          <div className={styles.headerActions}>
            <button className={styles.printBtn} onClick={handlePrint}>
              <PrinterIcon /> In báo cáo
            </button>
            <button className={styles.exportBtn} onClick={() => handleExport('pdf')}>
              <DownloadIcon /> Xuất PDF
            </button>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.tabs}>
            {reportTypes.map(t => (
              <button key={t.id} className={`${styles.tab} ${activeTab === t.id ? styles.activeTab : ''}`} onClick={() => setActiveTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
          <div className={styles.dateRange}>
            {dateRanges.map(r => (
              <button key={r.id} className={`${styles.rangeBtn} ${dateRange === r.id ? styles.activeRange : ''}`} onClick={() => setDateRange(r.id)}>
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'asset_summary' && (
          <div className={styles.reportContent}>
            <div className={styles.statsRow}>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>Tổng tài sản</div>
                <div className={styles.statValue}>{mockAssets.length}</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>Tổng giá trị</div>
                <div className={styles.statValue}>{totalValue.toLocaleString('vi-VN')} đ</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>Khấu hao</div>
                <div className={styles.statValue}>{Math.round(totalDepreciation).toLocaleString('vi-VN')} đ</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>Giá trị còn lại</div>
                <div className={styles.statValue}>{(totalValue - totalDepreciation).toLocaleString('vi-VN')} đ</div>
              </div>
            </div>
            <div className={styles.chartsGrid}>
              <div className={styles.chartCard}>
                <h3 className={styles.chartTitle}>Tài sản theo danh mục</h3>
                <div className={styles.chartBox}><Pie data={categoryChartData} options={chartOptions} /></div>
              </div>
              <div className={styles.chartCard}>
                <h3 className={styles.chartTitle}>Tình trạng tài sản</h3>
                <div className={styles.chartBox}><Pie data={statusChartData} options={chartOptions} /></div>
              </div>
              <div className={styles.chartCardWide}>
                <h3 className={styles.chartTitle}>So sánh giá trị tài sản</h3>
                <div className={styles.chartBox}><Bar data={depreciationChartData} options={chartOptions} /></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'depreciation' && (
          <div className={styles.reportContent}>
            <div className={styles.statsRow}>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>Tổng giá trị</div>
                <div className={styles.statValue}>{totalValue.toLocaleString('vi-VN')} đ</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>Tổng khấu hao</div>
                <div className={styles.statValue}>{Math.round(totalDepreciation).toLocaleString('vi-VN')} đ</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>Giá trị còn lại</div>
                <div className={styles.statValue}>{(totalValue - totalDepreciation).toLocaleString('vi-VN')} đ</div>
              </div>
            </div>
            <div className={styles.chartCardWide}>
              <h3 className={styles.chartTitle}>Biểu đồ khấu hao theo tài sản</h3>
              <div className={styles.chartBox}><Bar data={depreciationChartData} options={chartOptions} /></div>
            </div>
            <div className={styles.tableCard}>
              <table className={styles.table}>
                <thead>
                  <tr><th>Mã tài sản</th><th>Tên tài sản</th><th>Giá mua</th><th>Khấu hao</th><th>Giá trị còn lại</th></tr>
                </thead>
                <tbody>
                  {mockAssets.slice(0, 10).map(a => {
                    const age = (new Date() - new Date(a.purchaseDate)) / (1000 * 60 * 60 * 24 * 365);
                    const dep = Math.round(a.purchasePrice * Math.min(age * 0.1, 1));
                    return (
                      <tr key={a.id}>
                        <td>{a.assetCode}</td>
                        <td>{a.name}</td>
                        <td>{a.purchasePrice.toLocaleString('vi-VN')} đ</td>
                        <td>{dep.toLocaleString('vi-VN')} đ</td>
                        <td>{(a.purchasePrice - dep).toLocaleString('vi-VN')} đ</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'maintenance' && (
          <div className={styles.reportContent}>
            <div className={styles.statsRow}>
              <div className={styles.statCard}><div className={styles.statLabel}>Tổng bảo trì</div><div className={styles.statValue}>{mockMaintenance.length}</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>Hoàn thành</div><div className={styles.statValue}>{mockMaintenance.filter(m => m.status === 'completed').length}</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>Đang xử lý</div><div className={styles.statValue}>{mockMaintenance.filter(m => m.status === 'in_progress').length}</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>Chi phí</div><div className={styles.statValue}>{mockMaintenance.reduce((s, m) => s + (m.cost || 0), 0).toLocaleString('vi-VN')} đ</div></div>
            </div>
            <div className={styles.chartCardWide}>
              <h3 className={styles.chartTitle}>Chi phí bảo trì theo tháng</h3>
              <div className={styles.chartBox}><Line data={maintenanceChartData} options={chartOptions} /></div>
            </div>
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className={styles.reportContent}>
            <div className={styles.statsRow}>
              <div className={styles.statCard}><div className={styles.statLabel}>Tổng kiểm kê</div><div className={styles.statValue}>{mockInventory.length}</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>Hoàn thành</div><div className={styles.statValue}>{mockInventory.filter(i => i.status === 'completed').length}</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>Tài sản thiếu</div><div className={styles.statValue}>{mockInventory.reduce((s, i) => s + (i.missingAssets || 0), 0)}</div></div>
              <div className={styles.statCard}><div className={styles.statLabel}>Tài sản hỏng</div><div className={styles.statValue}>{mockInventory.reduce((s, i) => s + (i.damagedAssets || 0), 0)}</div></div>
            </div>
            <div className={styles.tableCard}>
              <table className={styles.table}>
                <thead><tr><th>Mã kiểm kê</th><th>Ngày</th><th>Địa điểm</th><th>Đủ</th><th>Thiếu</th><th>Dư</th><th>Hỏng</th></tr></thead>
                <tbody>
                  {mockInventory.map(i => (
                    <tr key={i.id}>
                      <td>{i.inventoryCode}</td>
                      <td>{new Date(i.inventoryDate).toLocaleDateString('vi-VN')}</td>
                      <td>{i.location}</td>
                      <td>{i.presentAssets}</td>
                      <td className={styles.missing}>{i.missingAssets}</td>
                      <td>{i.surplusAssets}</td>
                      <td className={styles.damaged}>{i.damagedAssets}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className={styles.exportBar}>
          <span className={styles.exportLabel}>Xuất báo cáo:</span>
          <button className={styles.exportBtn} onClick={() => handleExport('excel')}>
            <FileTextIcon /> Excel
          </button>
          <button className={styles.exportBtn} onClick={() => handleExport('csv')}>
            <GridIcon /> CSV
          </button>
          <button className={styles.exportBtn} onClick={() => handleExport('pdf')}>
            <DownloadIcon /> PDF
          </button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AssetReports;
