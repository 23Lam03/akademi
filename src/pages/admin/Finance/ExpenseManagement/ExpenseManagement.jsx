import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '../../../../components/ui';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { mockExpenses, expenseCategories } from '../../../../data/mock/mockExpenses';
import ExpenseFormModal from './ExpenseFormModal';
import styles from './ExpenseManagement.module.css';

// Icons
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const UserCheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <polyline points="17 11 19 13 23 9" />
  </svg>
);

const MonitorIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const BuildingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <line x1="9" y1="6" x2="9" y2="6" />
    <line x1="15" y1="6" x2="15" y2="6" />
    <line x1="9" y1="10" x2="9" y2="10" />
    <line x1="15" y1="10" x2="15" y2="10" />
    <line x1="9" y1="14" x2="9" y2="14" />
    <line x1="15" y1="14" x2="15" y2="14" />
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const MoreHorizontalIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </svg>
);

const ExpenseManagement = () => {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState(mockExpenses);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterDateRange, setFilterDateRange] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const stats = useMemo(() => {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const currentMonth = expenses.filter(e => e.date.startsWith(new Date().toISOString().slice(0, 7)));
    const monthTotal = currentMonth.reduce((sum, e) => sum + e.amount, 0);
    const currentYear = expenses.filter(e => e.date.startsWith(new Date().getFullYear()));
    const yearTotal = currentYear.reduce((sum, e) => sum + e.amount, 0);
    const avgMonthly = yearTotal / 12;
    return { total, monthTotal, yearTotal, avgMonthly };
  }, [expenses]);

  const getDateRangeFilter = () => {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const startOfYear = new Date(today.getFullYear(), 0, 1);

    switch (filterDateRange) {
      case 'month':
        return { start: startOfMonth.toISOString().split('T')[0], end: new Date().toISOString().split('T')[0] };
      case 'year':
        return { start: startOfYear.toISOString().split('T')[0], end: new Date().toISOString().split('T')[0] };
      default:
        return null;
    }
  };

  const filteredExpenses = useMemo(() => {
    let result = [...expenses];
    const dateRange = getDateRangeFilter();

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(e =>
        e.description.toLowerCase().includes(search) ||
        e.invoiceNumber.toLowerCase().includes(search) ||
        e.recipient.toLowerCase().includes(search) ||
        e.categoryName.toLowerCase().includes(search)
      );
    }

    if (filterCategory) {
      result = result.filter(e => e.category === filterCategory);
    }

    if (filterStatus) {
      result = result.filter(e => e.status === filterStatus);
    }

    if (dateRange) {
      result = result.filter(e => e.date >= dateRange.start && e.date <= dateRange.end);
    }

    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (sortConfig.direction === 'desc') {
        return aVal < bVal ? 1 : -1;
      }
      return aVal > bVal ? 1 : -1;
    });

    return result;
  }, [expenses, debouncedSearch, filterCategory, filterStatus, filterDateRange, sortConfig]);

  const totalPages = Math.ceil(filteredExpenses.length / pageSize);
  const paginatedExpenses = filteredExpenses.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleCreate = () => {
    setEditingExpense(null);
    setModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingExpense(item);
    setModalOpen(true);
  };

  const handleSave = (data) => {
    if (editingExpense) {
      setExpenses(prev => prev.map(e => e.id === editingExpense.id ? { ...data, id: e.id } : e));
    } else {
      setExpenses(prev => [{ ...data, id: `exp${Date.now()}` }, ...prev]);
    }
    setModalOpen(false);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const getCategoryConfig = (category) => expenseCategories[category] || {};

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const categoryIcons = {
    salary: UserCheckIcon,
    equipment: MonitorIcon,
    facility: BuildingIcon,
    library: BookIcon,
    event: CalendarIcon,
    utilities: MonitorIcon,
    other: MoreHorizontalIcon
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
          <span>Chi phí</span>
        </div>

        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý chi phí</h1>
            <span className={styles.subtitle}>
              Quản lý chi phí trường ({filteredExpenses.length} bản ghi)
            </span>
          </div>
          <div className={styles.headerActions}>
            <Button variant="primary" onClick={handleCreate}>
              <PlusIcon />
              <span>Thêm chi phí</span>
            </Button>
          </div>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF2F2', color: '#dc2626' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{formatCurrency(stats.total)}</span>
              <span className={styles.statLabel}>Tổng chi phí</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7', color: '#d97706' }}>
              <CalendarIcon />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{formatCurrency(stats.monthTotal)}</span>
              <span className={styles.statLabel}>Chi phí tháng này</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{formatCurrency(stats.yearTotal)}</span>
              <span className={styles.statLabel}>Chi phí năm</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{formatCurrency(stats.avgMonthly)}</span>
              <span className={styles.statLabel}>Trung bình/tháng</span>
            </div>
          </div>
        </div>

        {/* Category Cards */}
        <div className={styles.categorySection}>
          <h3 className={styles.sectionTitle}>Chi phí theo danh mục</h3>
          <div className={styles.categoryGrid}>
            {Object.entries(expenseCategories).slice(0, 6).map(([key, config]) => {
              const IconComponent = categoryIcons[key] || MoreHorizontalIcon;
              const categoryTotal = expenses.filter(e => e.category === key).reduce((sum, e) => sum + e.amount, 0);
              return (
                <div
                  key={key}
                  className={`${styles.categoryCard} ${filterCategory === key ? styles.active : ''}`}
                  onClick={() => setFilterCategory(filterCategory === key ? '' : key)}
                  style={{ borderLeftColor: config.color }}
                >
                  <div className={styles.categoryIcon} style={{ backgroundColor: config.bgColor, color: config.color }}>
                    <IconComponent />
                  </div>
                  <div className={styles.categoryInfo}>
                    <span className={styles.categoryName}>{config.label}</span>
                    <span className={styles.categoryAmount}>{formatCurrency(categoryTotal)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.filtersBar}>
          <div className={styles.searchWrapper}>
            <SearchIcon />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className={styles.filters}>
            <select
              className={styles.filterSelect}
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">Tất cả danh mục</option>
              <option value="salary">Lương giáo viên</option>
              <option value="equipment">Thiết bị</option>
              <option value="facility">Cơ sở vật chất</option>
              <option value="library">Thư viện</option>
              <option value="event">Sự kiện</option>
              <option value="utilities">Điện nước</option>
              <option value="other">Khác</option>
            </select>
            <select
              className={styles.filterSelect}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">Tất cả trạng thái</option>
              <option value="paid">Đã thanh toán</option>
              <option value="pending">Chờ thanh toán</option>
            </select>
            <select
              className={styles.filterSelect}
              value={filterDateRange}
              onChange={(e) => setFilterDateRange(e.target.value)}
            >
              <option value="all">Tất cả thời gian</option>
              <option value="month">Tháng này</option>
              <option value="year">Năm nay</option>
            </select>
            {(filterCategory || filterStatus || filterDateRange !== 'all') && (
              <Button variant="ghost" size="sm" onClick={() => { setFilterCategory(''); setFilterStatus(''); setFilterDateRange('all'); }}>
                Đặt lại
              </Button>
            )}
          </div>
        </div>

        <div className={styles.tableSection}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th onClick={() => handleSort('date')} className={styles.sortable}>
                  Ngày {sortConfig.key === 'date' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th>Danh mục</th>
                <th onClick={() => handleSort('amount')} className={styles.sortable}>
                  Số tiền {sortConfig.key === 'amount' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th>Mô tả</th>
                <th>Người nhận</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {paginatedExpenses.length === 0 ? (
                <tr>
                  <td colSpan="6" className={styles.emptyState}>
                    <div className={styles.emptyContent}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <line x1="12" y1="1" x2="12" y2="23" />
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                      </svg>
                      <span>Không có chi phí nào</span>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedExpenses.map((item) => {
                  const categoryConfig = getCategoryConfig(item.category);
                  return (
                    <tr key={item.id}>
                      <td>{new Date(item.date).toLocaleDateString('vi-VN')}</td>
                      <td>
                        <Badge style={{ backgroundColor: categoryConfig.bgColor, color: categoryConfig.color }}>
                          {categoryConfig.label}
                        </Badge>
                      </td>
                      <td>
                        <span className={styles.amount}>{formatCurrency(item.amount)}</span>
                      </td>
                      <td>
                        <div className={styles.description}>
                          <span>{item.description}</span>
                        </div>
                      </td>
                      <td>
                        <span className={styles.recipient}>{item.recipient}</span>
                      </td>
                      <td>
                        <Badge variant={item.status === 'paid' ? 'success' : 'warning'}>
                          {item.status === 'paid' ? 'Đã thanh toán' : 'Chờ thanh toán'}
                        </Badge>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {filteredExpenses.length > pageSize && (
          <div className={styles.pagination}>
            <span className={styles.paginationInfo}>
              Hiển thị {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredExpenses.length)} của {filteredExpenses.length}
            </span>
            <div className={styles.paginationControls}>
              <button className={styles.pageBtn} onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
                Trước
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) pageNum = i + 1;
                else if (currentPage <= 3) pageNum = i + 1;
                else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                else pageNum = currentPage - 2 + i;
                return (
                  <button key={pageNum} className={`${styles.pageBtn} ${currentPage === pageNum ? styles.activePage : ''}`} onClick={() => setCurrentPage(pageNum)}>
                    {pageNum}
                  </button>
                );
              })}
              <button className={styles.pageBtn} onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                Sau
              </button>
            </div>
            <select className={styles.pageSizeSelect} value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}>
              <option value={10}>10 / trang</option>
              <option value={20}>20 / trang</option>
              <option value={50}>50 / trang</option>
            </select>
          </div>
        )}

        <ExpenseFormModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
          expense={editingExpense}
        />
      </div>
    </AdminLayout>
  );
};

export default ExpenseManagement;
