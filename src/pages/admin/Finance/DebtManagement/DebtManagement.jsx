import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '../../../../components/ui';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { mockDebts, debtStatus } from '../../../../data/mock/mockDebts';
import styles from './DebtManagement.module.css';

// Icons
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const AlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const DebtManagement = () => {
  const navigate = useNavigate();
  const [debts, setDebts] = useState(mockDebts);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const stats = useMemo(() => {
    const total = debts.length;
    const overdue = debts.filter(d => d.status === 'overdue').length;
    const dueSoon = debts.filter(d => d.status === 'due_soon').length;
    const totalAmount = debts.reduce((sum, d) => sum + d.remainingAmount, 0);
    const paidDebts = debts.filter(d => d.paidAmount > 0).length;
    const rate = total > 0 ? Math.round((paidDebts / total) * 100) : 0;
    return { total, overdue, dueSoon, totalAmount, rate };
  }, [debts]);

  const filteredDebts = useMemo(() => {
    return debts.filter(d => {
      const searchLower = debouncedSearch.toLowerCase();
      const matchesSearch = !debouncedSearch ||
        d.studentName.toLowerCase().includes(searchLower) ||
        d.studentCode.toLowerCase().includes(searchLower) ||
        d.invoiceNumber.toLowerCase().includes(searchLower);

      const matchesStatus = !filterStatus || d.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [debts, debouncedSearch, filterStatus]);

  const totalPages = Math.ceil(filteredDebts.length / pageSize);
  const paginatedDebts = filteredDebts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Get urgent debts for alerts
  const urgentDebts = useMemo(() => {
    return debts
      .filter(d => d.status === 'overdue' || d.status === 'due_soon')
      .sort((a, b) => {
        if (a.status === 'overdue' && b.status !== 'overdue') return -1;
        if (b.status === 'overdue' && a.status !== 'overdue') return 1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      })
      .slice(0, 5);
  }, [debts]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const getStatusConfig = (status) => debtStatus[status] || {};

  const handleSendReminder = (debt) => {
    alert(`Đã gửi nhắc nợ cho học sinh ${debt.studentName}`);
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
          <span>Công nợ</span>
        </div>

        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý công nợ</h1>
            <span className={styles.subtitle}>
              Quản lý công nợ học phí ({filteredDebts.length} bản ghi)
            </span>
          </div>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{formatCurrency(stats.totalAmount)}</span>
              <span className={styles.statLabel}>Tổng công nợ</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF2F2', color: '#dc2626' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stats.overdue}</span>
              <span className={styles.statLabel}>Quá hạn</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7', color: '#d97706' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stats.dueSoon}</span>
              <span className={styles.statLabel}>Sắp đến hạn</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="20" x2="12" y2="10" />
                <line x1="18" y1="20" x2="18" y2="4" />
                <line x1="6" y1="20" x2="6" y2="16" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stats.rate}%</span>
              <span className={styles.statLabel}>Tỷ lệ thanh toán</span>
            </div>
          </div>
        </div>

        {/* Debt Alerts */}
        {urgentDebts.length > 0 && (
          <div className={styles.alertsSection}>
            <h3 className={styles.sectionTitle}>
              <AlertIcon />
              <span>Cảnh báo công nợ</span>
            </h3>
            <div className={styles.alertsGrid}>
              {urgentDebts.map((debt) => {
                const statusConfig = getStatusConfig(debt.status);
                return (
                  <div key={debt.id} className={styles.alertCard} style={{ borderLeftColor: statusConfig.color }}>
                    <div className={styles.alertHeader}>
                      <Badge
                        variant={debt.status === 'overdue' ? 'danger' : 'warning'}
                        style={{ backgroundColor: statusConfig.bgColor, color: statusConfig.color }}
                      >
                        {statusConfig.label}
                      </Badge>
                      <span className={styles.alertDate}>
                        Hạn: {new Date(debt.dueDate).toLocaleDateString('vi-VN')}
                      </span>
                    </div>
                    <div className={styles.alertContent}>
                      <span className={styles.alertName}>{debt.studentName}</span>
                      <span className={styles.alertCode}>{debt.studentCode} - {debt.className}</span>
                    </div>
                    <div className={styles.alertAmount}>
                      {formatCurrency(debt.remainingAmount)}
                    </div>
                    <div className={styles.alertActions}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/admin/finance/debts/${debt.id}`)}
                      >
                        <EyeIcon />
                        Chi tiết
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleSendReminder(debt)}
                      >
                        <BellIcon />
                        Nhắc nợ
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className={styles.filtersBar}>
          <div className={styles.searchWrapper}>
            <SearchIcon />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, mã HS, số hóa đơn..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className={styles.filters}>
            <select
              className={styles.filterSelect}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">Tất cả trạng thái</option>
              <option value="overdue">Quá hạn</option>
              <option value="partial">Một phần</option>
              <option value="due_soon">Sắp đến hạn</option>
            </select>
            {filterStatus && (
              <Button variant="ghost" size="sm" onClick={() => setFilterStatus('')}>
                Đặt lại
              </Button>
            )}
          </div>
        </div>

        <div className={styles.tableSection}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Học sinh</th>
                <th>Mã hóa đơn</th>
                <th>Số tiền gốc</th>
                <th>Đã thanh toán</th>
                <th>Còn nợ</th>
                <th>Ngày đến hạn</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {paginatedDebts.length === 0 ? (
                <tr>
                  <td colSpan="8" className={styles.emptyState}>
                    <div className={styles.emptyContent}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      <span>Không có công nợ nào</span>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedDebts.map((debt) => {
                  const statusConfig = getStatusConfig(debt.status);
                  return (
                    <tr key={debt.id}>
                      <td>
                        <div className={styles.studentInfo}>
                          <span className={styles.studentName}>{debt.studentName}</span>
                          <span className={styles.studentCode}>{debt.studentCode} - {debt.className}</span>
                        </div>
                      </td>
                      <td>
                        <span className={styles.invoiceNumber}>{debt.invoiceNumber}</span>
                      </td>
                      <td>
                        <span className={styles.originalAmount}>{formatCurrency(debt.originalAmount)}</span>
                      </td>
                      <td>
                        <span className={styles.paidAmount}>{formatCurrency(debt.paidAmount)}</span>
                      </td>
                      <td>
                        <span className={styles.remainingAmount}>{formatCurrency(debt.remainingAmount)}</span>
                      </td>
                      <td>
                        <span className={styles.dueDate}>
                          {new Date(debt.dueDate).toLocaleDateString('vi-VN')}
                        </span>
                      </td>
                      <td>
                        <Badge
                          variant={
                            debt.status === 'overdue' ? 'danger' :
                            debt.status === 'partial' ? 'warning' : 'info'
                          }
                          style={{ backgroundColor: statusConfig.bgColor, color: statusConfig.color }}
                        >
                          {statusConfig.label}
                        </Badge>
                      </td>
                      <td>
                        <div className={styles.actions}>
                          <button
                            className={styles.actionBtn}
                            onClick={() => navigate(`/admin/finance/debts/${debt.id}`)}
                            title="Xem chi tiết"
                          >
                            <EyeIcon />
                          </button>
                          <button
                            className={styles.actionBtn}
                            onClick={() => handleSendReminder(debt)}
                            title="Gửi nhắc nợ"
                          >
                            <BellIcon />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {filteredDebts.length > pageSize && (
          <div className={styles.pagination}>
            <span className={styles.paginationInfo}>
              Hiển thị {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredDebts.length)} của {filteredDebts.length}
            </span>
            <div className={styles.paginationControls}>
              <button
                className={styles.pageBtn}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                Trước
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) pageNum = i + 1;
                else if (currentPage <= 3) pageNum = i + 1;
                else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                else pageNum = currentPage - 2 + i;
                return (
                  <button
                    key={pageNum}
                    className={`${styles.pageBtn} ${currentPage === pageNum ? styles.activePage : ''}`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                className={styles.pageBtn}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Sau
              </button>
            </div>
            <select
              className={styles.pageSizeSelect}
              value={pageSize}
              onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
            >
              <option value={10}>10 / trang</option>
              <option value={20}>20 / trang</option>
              <option value={50}>50 / trang</option>
            </select>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default DebtManagement;
