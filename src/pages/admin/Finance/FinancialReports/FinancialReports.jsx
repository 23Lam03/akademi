import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '../../../../components/ui';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { mockRevenue } from '../../../../data/mock/mockRevenue';
import { mockExpenses } from '../../../../data/mock/mockExpenses';
import { mockDebts } from '../../../../data/mock/mockDebts';
import styles from './FinancialReports.module.css';

// Icons
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const FileTextIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const PrinterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

const TrendingUpIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const TrendingDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
    <polyline points="17 18 23 18 23 12" />
  </svg>
);

const FinancialReports = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('revenue');
  const [dateRange, setDateRange] = useState('month');

  const tabs = [
    { id: 'revenue', label: 'Doanh thu' },
    { id: 'expense', label: 'Chi phí' },
    { id: 'profit', label: 'Lợi nhuận' },
    { id: 'debt', label: 'Công nợ' },
    { id: 'tuition', label: 'Học phí' }
  ];

  const dateRanges = [
    { value: 'today', label: 'Hôm nay' },
    { value: 'week', label: 'Tuần này' },
    { value: 'month', label: 'Tháng này' },
    { value: 'quarter', label: 'Quý' },
    { value: 'year', label: 'Năm' },
    { value: 'custom', label: 'Tùy chỉnh' }
  ];

  // Calculate stats
  const stats = useMemo(() => {
    const totalRevenue = mockRevenue.reduce((sum, r) => sum + r.amount, 0);
    const totalExpense = mockExpenses.reduce((sum, e) => sum + e.amount, 0);
    const profit = totalRevenue - totalExpense;
    const profitMargin = totalRevenue > 0 ? (profit / totalRevenue) * 100 : 0;

    const totalDebt = mockDebts.reduce((sum, d) => sum + d.remainingAmount, 0);
    const overdueDebt = mockDebts.filter(d => d.status === 'overdue').length;
    const dueSoonDebt = mockDebts.filter(d => d.status === 'due_soon').length;

    return {
      revenue: { total: totalRevenue, avgMonthly: totalRevenue / 12 },
      expense: { total: totalExpense, avgMonthly: totalExpense / 12 },
      profit: { amount: profit, margin: profitMargin },
      debt: { total: totalDebt, overdue: overdueDebt, dueSoon: dueSoonDebt },
      tuition: { total: totalRevenue * 0.85 }
    };
  }, []);

  // Expense by category
  const expenseByCategory = useMemo(() => {
    const categories = {};
    mockExpenses.forEach(e => {
      if (!categories[e.category]) {
        categories[e.category] = { amount: 0, count: 0 };
      }
      categories[e.category].amount += e.amount;
      categories[e.category].count += 1;
    });
    return Object.entries(categories).sort((a, b) => b[1].amount - a[1].amount);
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(amount);
  };

  const handleExport = (format) => {
    alert(`Xuất báo cáo định dạng ${format.toUpperCase()}`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <span onClick={() => navigate('/admin')}>Trang chủ</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin')}>Quản trị</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin/finance')}>Tài chính</span>
          <ChevronRightIcon />
          <span>Báo cáo</span>
        </div>

        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Báo cáo tài chính</h1>
            <span className={styles.subtitle}>
              Xem và xuất báo cáo tài chính
            </span>
          </div>
          <div className={styles.headerActions}>
            <Button variant="outline" onClick={() => handleExport('excel')}>
              <DownloadIcon />
              Excel
            </Button>
            <Button variant="outline" onClick={() => handleExport('csv')}>
              <DownloadIcon />
              CSV
            </Button>
            <Button variant="outline" onClick={() => handleExport('pdf')}>
              <DownloadIcon />
              PDF
            </Button>
            <Button variant="secondary" onClick={handlePrint}>
              <PrinterIcon />
              In báo cáo
            </Button>
          </div>
        </div>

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

        {/* Date Range Selector */}
        <div className={styles.dateRangeSection}>
          <div className={styles.dateRangeButtons}>
            {dateRanges.map(range => (
              <button
                key={range.value}
                className={`${styles.dateRangeBtn} ${dateRange === range.value ? styles.activeDateRange : ''}`}
                onClick={() => setDateRange(range.value)}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Cards */}
        <div className={styles.summarySection}>
          {activeTab === 'revenue' && (
            <>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
                  <TrendingUpIcon />
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>{formatCurrency(stats.revenue.total)}</span>
                  <span className={styles.summaryLabel}>Tổng doanh thu</span>
                </div>
              </div>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>{formatCurrency(stats.revenue.avgMonthly)}</span>
                  <span className={styles.summaryLabel}>Trung bình/tháng</span>
                </div>
              </div>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#FEF3C7', color: '#d97706' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>+12.5%</span>
                  <span className={styles.summaryLabel}>So với kỳ trước</span>
                </div>
              </div>
            </>
          )}

          {activeTab === 'expense' && (
            <>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#FEF2F2', color: '#dc2626' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>{formatCurrency(stats.expense.total)}</span>
                  <span className={styles.summaryLabel}>Tổng chi phí</span>
                </div>
              </div>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>{formatCurrency(stats.expense.avgMonthly)}</span>
                  <span className={styles.summaryLabel}>Trung bình/tháng</span>
                </div>
              </div>
            </>
          )}

          {activeTab === 'profit' && (
            <>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
                  <TrendingUpIcon />
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>{formatCurrency(stats.profit.amount)}</span>
                  <span className={styles.summaryLabel}>Lợi nhuận</span>
                </div>
              </div>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="19" y1="5" x2="5" y2="19" />
                    <circle cx="6.5" cy="6.5" r="2.5" />
                    <circle cx="17.5" cy="17.5" r="2.5" />
                  </svg>
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>{stats.profit.margin.toFixed(1)}%</span>
                  <span className={styles.summaryLabel}>Biên lợi nhuận</span>
                </div>
              </div>
            </>
          )}

          {activeTab === 'debt' && (
            <>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#FEF2F2', color: '#dc2626' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>{formatCurrency(stats.debt.total)}</span>
                  <span className={styles.summaryLabel}>Tổng công nợ</span>
                </div>
              </div>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#FEF3C7', color: '#d97706' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>{stats.debt.overdue}</span>
                  <span className={styles.summaryLabel}>Quá hạn</span>
                </div>
              </div>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#EFF6FF', color: '#3B82F6' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>{stats.debt.dueSoon}</span>
                  <span className={styles.summaryLabel}>Sắp đến hạn</span>
                </div>
              </div>
            </>
          )}

          {activeTab === 'tuition' && (
            <>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
                  <TrendingUpIcon />
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>{formatCurrency(stats.tuition.total)}</span>
                  <span className={styles.summaryLabel}>Tổng học phí</span>
                </div>
              </div>
              <div className={styles.summaryCard}>
                <div className={styles.summaryIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div className={styles.summaryContent}>
                  <span className={styles.summaryValue}>450</span>
                  <span className={styles.summaryLabel}>Học sinh đóng đủ</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Report Content */}
        <div className={styles.reportSection}>
          <div className={styles.reportCard}>
            <div className={styles.reportHeader}>
              <FileTextIcon />
              <h3>
                {tabs.find(t => t.id === activeTab)?.label} chi tiết
              </h3>
            </div>
            <div className={styles.reportBody}>
              {activeTab === 'expense' && (
                <div className={styles.categoryBreakdown}>
                  <h4>Chi phí theo danh mục</h4>
                  <div className={styles.breakdownList}>
                    {expenseByCategory.map(([category, data]) => {
                      const percentage = (data.amount / stats.expense.total) * 100;
                      const colors = {
                        salary: '#3B82F6',
                        equipment: '#8B5CF6',
                        facility: '#10B981',
                        library: '#F59E0B',
                        event: '#EC4899',
                        utilities: '#6366F1',
                        other: '#6B7280'
                      };
                      return (
                        <div key={category} className={styles.breakdownItem}>
                          <div className={styles.breakdownInfo}>
                            <span className={styles.breakdownName}>{data.category}</span>
                            <span className={styles.breakdownValue}>{formatCurrency(data.amount)}</span>
                          </div>
                          <div className={styles.progressBar}>
                            <div
                              className={styles.progressFill}
                              style={{
                                width: `${percentage}%`,
                                backgroundColor: colors[category] || '#6B7280'
                              }}
                            />
                          </div>
                          <span className={styles.breakdownPercent}>{percentage.toFixed(1)}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'profit' && (
                <div className={styles.profitSummary}>
                  <div className={styles.profitRow}>
                    <span>Tổng doanh thu</span>
                    <span className={styles.positive}>{formatCurrency(stats.revenue.total)}</span>
                  </div>
                  <div className={styles.profitRow}>
                    <span>Tổng chi phí</span>
                    <span className={styles.negative}>{formatCurrency(stats.expense.total)}</span>
                  </div>
                  <div className={styles.profitDivider}></div>
                  <div className={`${styles.profitRow} ${styles.profitTotal}`}>
                    <span>Lợi nhuận ròng</span>
                    <span className={styles.positive}>{formatCurrency(stats.profit.amount)}</span>
                  </div>
                  <div className={`${styles.profitRow} ${styles.profitTotal}`}>
                    <span>Biên lợi nhuận</span>
                    <span className={styles.positive}>{stats.profit.margin.toFixed(1)}%</span>
                  </div>
                </div>
              )}

              {(activeTab === 'revenue' || activeTab === 'tuition') && (
                <div className={styles.summaryChart}>
                  <div className={styles.chartPlaceholder}>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <line x1="18" y1="20" x2="18" y2="10" />
                      <line x1="12" y1="20" x2="12" y2="4" />
                      <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                    <span>Biểu đồ doanh thu</span>
                  </div>
                </div>
              )}

              {activeTab === 'debt' && (
                <div className={styles.debtSummary}>
                  <div className={styles.debtAlertCard}>
                    <div className={styles.alertHeader}>
                      <Badge variant="danger">Quá hạn</Badge>
                    </div>
                    <div className={styles.alertCount}>{stats.debt.overdue} khoản</div>
                    <div className={styles.alertAmount}>
                      {formatCurrency(mockDebts.filter(d => d.status === 'overdue').reduce((sum, d) => sum + d.remainingAmount, 0))}
                    </div>
                  </div>
                  <div className={styles.debtAlertCard}>
                    <div className={styles.alertHeader}>
                      <Badge variant="warning">Sắp đến hạn</Badge>
                    </div>
                    <div className={styles.alertCount}>{stats.debt.dueSoon} khoản</div>
                    <div className={styles.alertAmount}>
                      {formatCurrency(mockDebts.filter(d => d.status === 'due_soon').reduce((sum, d) => sum + d.remainingAmount, 0))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default FinancialReports;
