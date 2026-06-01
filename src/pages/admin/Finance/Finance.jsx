import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../components/layout/AdminLayout/AdminLayout';
import { FinanceDashboard, RevenueChart, ExpenseChart } from '../../../components/finance';
import { mockFinance } from '../../../data/mock/mockFinance';
import { mockRevenue } from '../../../data/mock/mockRevenue';
import { mockExpenses } from '../../../data/mock/mockExpenses';
import { mockDebts } from '../../../data/mock/mockDebts';
import { mockInvoices } from '../../../data/mock/mockInvoices';
import { mockStudents } from '../../../data/mock/mockStudents';
import styles from './Finance.module.css';

// Icons
const FileTextIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);

const CreditCardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
    <line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);

const AwardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="8" r="6"/>
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const ScholarshipIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const DiscountIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
    <line x1="7" y1="7" x2="7.01" y2="7"/>
  </svg>
);

const DebtIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const RevenueIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);

const ExpenseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
    <polyline points="17 18 23 18 23 12"/>
  </svg>
);

const ReportIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const TrendingUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const DollarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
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

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
  });
};

const Finance = () => {
  const navigate = useNavigate();

  // Calculate summary stats
  const stats = useMemo(() => {
    const todayRevenue = mockRevenue
      .filter(r => r.date === new Date().toISOString().split('T')[0])
      .reduce((sum, r) => sum + (r.status === 'completed' ? r.amount : 0), 0);

    const overdueDebts = mockDebts
      .filter(d => d.status === 'overdue')
      .sort((a, b) => b.overdueDays - a.overdueDays)
      .slice(0, 3);

    const unpaidStudents = mockFinance
      .filter(f => f.paymentStatus === 'unpaid')
      .slice(0, 5);

    const revenueByCategory = mockRevenue.reduce((acc, r) => {
      if (r.status === 'completed') {
        acc[r.category] = (acc[r.category] || 0) + r.amount;
      }
      return acc;
    }, {});

    const topRevenueSources = Object.entries(revenueByCategory)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([category, amount]) => ({
        category,
        label: category === 'tuition' ? 'Học phí' : category === 'fee' ? 'Phí dịch vụ' : 'Khác',
        amount,
      }));

    return { todayRevenue, overdueDebts, unpaidStudents, topRevenueSources };
  }, []);

  const getStudentName = (studentId) => {
    const student = mockStudents.find(s => s.id === studentId);
    return student ? student.fullName : studentId;
  };

  const quickActions = [
    { id: 'scholarships', label: 'Quản lý học bổng', icon: <ScholarshipIcon />, path: '/admin/finance/scholarships' },
    { id: 'discounts', label: 'Quản lý giảm học phí', icon: <DiscountIcon />, path: '/admin/finance/discounts' },
    { id: 'debts', label: 'Quản lý công nợ', icon: <DebtIcon />, path: '/admin/finance/debts' },
    { id: 'revenue', label: 'Quản lý doanh thu', icon: <RevenueIcon />, path: '/admin/finance/revenue' },
    { id: 'expenses', label: 'Quản lý chi phí', icon: <ExpenseIcon />, path: '/admin/finance/expenses' },
    { id: 'reports', label: 'Báo cáo tài chính', icon: <ReportIcon />, path: '/admin/finance/reports' },
    { id: 'settings', label: 'Cài đặt', icon: <CreditCardIcon />, path: '/admin/finance/settings' },
  ];

  return (
    <AdminLayout>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý tài chính</h1>
            <span className={styles.subtitle}>
              Tổng quan tình hình tài chính của trường
            </span>
          </div>
        </div>

        {/* KPI Dashboard */}
        <div className={styles.kpiSection}>
          <FinanceDashboard 
            revenue={mockRevenue} 
            expenses={mockExpenses} 
            finance={mockFinance}
            debts={mockDebts}
          />
        </div>

        {/* Charts Grid */}
        <div className={styles.chartsGrid}>
          <div className={styles.chartCard}>
            <RevenueChart revenue={mockRevenue} />
          </div>
          <div className={styles.chartCard}>
            <ExpenseChart expenses={mockExpenses} />
          </div>
        </div>

        {/* Quick Actions */}
        <div className={styles.quickActions}>
          <h3 className={styles.sectionTitle}>Thao tác nhanh</h3>
          <div className={styles.actionButtons}>
            {quickActions.map((action) => (
              <button
                key={action.id}
                className={styles.actionBtn}
                onClick={() => navigate(action.path)}
              >
                {action.icon}
                <span>{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Widgets */}
        <div className={styles.widgetsGrid}>
          {/* Today's Revenue */}
          <div className={styles.widget}>
            <div className={styles.widgetHeader}>
              <div className={styles.widgetIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
                <TrendingUpIcon />
              </div>
              <h4>Doanh thu hôm nay</h4>
            </div>
            <div className={styles.widgetValue}>
              {formatCurrency(stats.todayRevenue)}
            </div>
            <div className={styles.widgetFooter}>
              <span className={styles.widgetTrend}>
                <TrendingUpIcon />
                <span>+12% so với hôm qua</span>
              </span>
            </div>
          </div>

          {/* Upcoming Debts */}
          <div className={styles.widget}>
            <div className={styles.widgetHeader}>
              <div className={styles.widgetIcon} style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
                <AlertIcon />
              </div>
              <h4>Khoản nợ sắp đến hạn</h4>
            </div>
            <div className={styles.widgetList}>
              {stats.overdueDebts.map((debt, index) => (
                <div key={debt.id} className={styles.widgetListItem}>
                  <div className={styles.widgetListInfo}>
                    <span className={styles.widgetListName}>{getStudentName(debt.studentId)}</span>
                    <span className={styles.widgetListDetail}>
                      {formatCurrency(debt.remainingAmount)} - {debt.overdueDays} ngày quá hạn
                    </span>
                  </div>
                  <span className={styles.widgetListBadge}>Quá hạn</span>
                </div>
              ))}
              {stats.overdueDebts.length === 0 && (
                <span className={styles.widgetEmpty}>Không có khoản nợ quá hạn</span>
              )}
            </div>
          </div>

          {/* Unpaid Students */}
          <div className={styles.widget}>
            <div className={styles.widgetHeader}>
              <div className={styles.widgetIcon} style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
                <UsersIcon />
              </div>
              <h4>Học sinh chưa đóng học phí</h4>
            </div>
            <div className={styles.widgetList}>
              {stats.unpaidStudents.map((finance, index) => {
                const student = mockStudents.find(s => s.id === finance.studentId);
                return (
                  <div key={finance.id} className={styles.widgetListItem}>
                    <div className={styles.widgetListInfo}>
                      <span className={styles.widgetListName}>
                        {student ? student.fullName : finance.studentId}
                      </span>
                      <span className={styles.widgetListDetail}>
                        {student ? student.className : ''} - {formatCurrency(finance.debtAmount)}
                      </span>
                    </div>
                    <span className={styles.widgetListBadgeDanger}>Chưa đóng</span>
                  </div>
                );
              })}
              {stats.unpaidStudents.length === 0 && (
                <span className={styles.widgetEmpty}>Tất cả học sinh đã đóng học phí</span>
              )}
            </div>
          </div>

          {/* Top Revenue Sources */}
          <div className={styles.widget}>
            <div className={styles.widgetHeader}>
              <div className={styles.widgetIcon} style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}>
                <DollarIcon />
              </div>
              <h4>Top nguồn thu</h4>
            </div>
            <div className={styles.widgetList}>
              {stats.topRevenueSources.map((source, index) => (
                <div key={source.category} className={styles.widgetListItem}>
                  <div className={styles.widgetListInfo}>
                    <span className={styles.widgetListName}>{source.label}</span>
                    <span className={styles.widgetListDetail}>
                      {formatCurrency(source.amount)}
                    </span>
                  </div>
                  <span className={styles.widgetListRank}>#{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Finance;
