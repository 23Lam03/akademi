import { useState, useEffect } from 'react';
import styles from './FinanceDashboard.module.css';

// Icons
const TrendingUpIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const TrendingDownIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
    <polyline points="17 18 23 18 23 12"/>
  </svg>
);

const WalletIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
    <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z"/>
  </svg>
);

const MoneyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const ReceiptIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z"/>
    <path d="M8 10h8"/>
    <path d="M8 14h4"/>
  </svg>
);

const CreditCardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
    <line x1="1" y1="10" x2="23" y2="10"/>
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

const FinanceDashboard = ({ revenue = [], expenses = [], finance = [], debts = [] }) => {
  const [animatedValues, setAnimatedValues] = useState({
    totalRevenue: 0,
    totalExpenses: 0,
    profit: 0,
    totalReceivable: 0,
    totalCollected: 0,
    totalDebts: 0,
  });

  // Calculate totals
  const totals = {
    totalRevenue: revenue.reduce((sum, r) => sum + (r.status === 'completed' ? r.amount : 0), 0),
    totalExpenses: expenses.reduce((sum, e) => sum + (e.status === 'completed' ? e.amount : 0), 0),
    profit: revenue.reduce((sum, r) => sum + (r.status === 'completed' ? r.amount : 0), 0) - 
            expenses.reduce((sum, e) => sum + (e.status === 'completed' ? e.amount : 0), 0),
    totalReceivable: finance.reduce((sum, f) => sum + f.debtAmount, 0),
    totalCollected: finance.reduce((sum, f) => sum + f.paidAmount, 0),
    totalDebts: debts.filter(d => d.status === 'overdue').length,
  };

  // Count-up animation
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setAnimatedValues({
        totalRevenue: Math.round(totals.totalRevenue * easeOut),
        totalExpenses: Math.round(totals.totalExpenses * easeOut),
        profit: Math.round(totals.profit * easeOut),
        totalReceivable: Math.round(totals.totalReceivable * easeOut),
        totalCollected: Math.round(totals.totalCollected * easeOut),
        totalDebts: Math.round(totals.totalDebts * easeOut),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [totals]);

  const kpiData = [
    {
      id: 'revenue',
      label: 'Tổng doanh thu',
      value: animatedValues.totalRevenue,
      icon: <TrendingUpIcon />,
      color: '#10B981',
      bgColor: '#ECFDF5',
      trend: '+12%',
      trendUp: true,
    },
    {
      id: 'expenses',
      label: 'Tổng chi phí',
      value: animatedValues.totalExpenses,
      icon: <TrendingDownIcon />,
      color: '#EF4444',
      bgColor: '#FEF2F2',
      trend: '+5%',
      trendUp: false,
    },
    {
      id: 'profit',
      label: 'Lợi nhuận',
      value: animatedValues.profit,
      icon: <WalletIcon />,
      color: '#3B82F6',
      bgColor: '#EFF6FF',
      trend: '+8%',
      trendUp: true,
    },
    {
      id: 'receivable',
      label: 'Tổng học phí phải thu',
      value: animatedValues.totalReceivable,
      icon: <MoneyIcon />,
      color: '#F59E0B',
      bgColor: '#FFFBEB',
      trend: '-3%',
      trendUp: false,
    },
    {
      id: 'collected',
      label: 'Tổng học phí đã thu',
      value: animatedValues.totalCollected,
      icon: <CreditCardIcon />,
      color: '#8B5CF6',
      bgColor: '#F5F3FF',
      trend: '+15%',
      trendUp: true,
    },
    {
      id: 'debts',
      label: 'Tổng công nợ',
      value: animatedValues.totalDebts,
      icon: <AlertIcon />,
      color: '#EC4899',
      bgColor: '#FDF2F8',
      trend: '-2%',
      trendUp: true,
    },
  ];

  return (
    <div className={styles.dashboard}>
      <div className={styles.kpiGrid}>
        {kpiData.map((kpi) => (
          <div key={kpi.id} className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: kpi.bgColor, color: kpi.color }}>
              {kpi.icon}
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiLabel}>{kpi.label}</span>
              <span className={styles.kpiValue}>
                {kpi.id === 'debts' 
                  ? kpi.value.toLocaleString() 
                  : formatCurrency(kpi.value)}
              </span>
              <span className={`${styles.kpiTrend} ${kpi.trendUp ? styles.trendUp : styles.trendDown}`}>
                {kpi.trendUp ? <TrendingUpIcon /> : <TrendingDownIcon />}
                <span>{kpi.trend}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinanceDashboard;
