import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '../../../../components/ui';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { mockRevenue, revenueCategories } from '../../../../data/mock/mockRevenue';
import RevenueFormModal from './RevenueFormModal';
import styles from './RevenueManagement.module.css';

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

const TrendingUpIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const RevenueManagement = () => {
  const navigate = useNavigate();
  const [revenue, setRevenue] = useState(mockRevenue);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterDateRange, setFilterDateRange] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRevenue, setEditingRevenue] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const stats = useMemo(() => {
    const total = revenue.reduce((sum, r) => sum + r.amount, 0);
    const today = revenue.filter(r => r.date === new Date().toISOString().split('T')[0]);
    const todayTotal = today.reduce((sum, r) => sum + r.amount, 0);
    const currentMonth = revenue.filter(r => r.date.startsWith(new Date().toISOString().slice(0, 7)));
    const monthTotal = currentMonth.reduce((sum, r) => sum + r.amount, 0);
    const currentYear = revenue.filter(r => r.date.startsWith(new Date().getFullYear()));
    const yearTotal = currentYear.reduce((sum, r) => sum + r.amount, 0);
    return { total, todayTotal, monthTotal, yearTotal };
  }, [revenue]);

  const getDateRangeFilter = () => {
    const today = new Date();
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const startOfYear = new Date(today.getFullYear(), 0, 1);

    switch (filterDateRange) {
      case 'today':
        return { start: new Date().toISOString().split('T')[0], end: new Date().toISOString().split('T')[0] };
      case 'week':
        return { start: startOfWeek.toISOString().split('T')[0], end: new Date().toISOString().split('T')[0] };
      case 'month':
        return { start: startOfMonth.toISOString().split('T')[0], end: new Date().toISOString().split('T')[0] };
      case 'year':
        return { start: startOfYear.toISOString().split('T')[0], end: new Date().toISOString().split('T')[0] };
      default:
        return null;
    }
  };

  const filteredRevenue = useMemo(() => {
    let result = [...revenue];
    const dateRange = getDateRangeFilter();

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(r =>
        r.description.toLowerCase().includes(search) ||
        r.invoiceNumber.toLowerCase().includes(search) ||
        r.categoryName.toLowerCase().includes(search)
      );
    }

    if (filterCategory) {
      result = result.filter(r => r.category === filterCategory);
    }

    if (dateRange) {
      result = result.filter(r => r.date >= dateRange.start && r.date <= dateRange.end);
    }

    // Sort
    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (sortConfig.direction === 'desc') {
        return aVal < bVal ? 1 : -1;
      }
      return aVal > bVal ? 1 : -1;
    });

    return result;
  }, [revenue, debouncedSearch, filterCategory, filterDateRange, sortConfig]);

  const totalPages = Math.ceil(filteredRevenue.length / pageSize);
  const paginatedRevenue = filteredRevenue.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Category breakdown
  const categoryBreakdown = useMemo(() => {
    const breakdown = {};
    revenue.forEach(r => {
      if (!breakdown[r.category]) {
        breakdown[r.category] = { amount: 0, count: 0 };
      }
      breakdown[r.category].amount += r.amount;
      breakdown[r.category].count += 1;
    });
    return breakdown;
  }, [revenue]);

  const handleCreate = () => {
    setEditingRevenue(null);
    setModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingRevenue(item);
    setModalOpen(true);
  };

  const handleSave = (data) => {
    if (editingRevenue) {
      setRevenue(prev => prev.map(r => r.id === editingRevenue.id ? { ...data, id: r.id } : r));
    } else {
      setRevenue(prev => [{ ...data, id: `rev${Date.now()}` }, ...prev]);
    }
    setModalOpen(false);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const getCategoryConfig = (category) => revenueCategories[category] || {};

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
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
          <span>Doanh thu</span>
        </div>

        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý doanh thu</h1>
            <span className={styles.subtitle}>
              Quản lý doanh thu trường ({filteredRevenue.length} bản ghi)
            </span>
          </div>
          <div className={styles.headerActions}>
            <Button variant="primary" onClick={handleCreate}>
              <PlusIcon />
              <span>Thêm doanh thu</span>
            </Button>
          </div>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{formatCurrency(stats.total)}</span>
              <span className={styles.statLabel}>Tổng doanh thu</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
              <TrendingUpIcon />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{formatCurrency(stats.todayTotal)}</span>
              <span className={styles.statLabel}>Doanh thu hôm nay</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7', color: '#d97706' }}>
              <CalendarIcon />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{formatCurrency(stats.monthTotal)}</span>
              <span className={styles.statLabel}>Doanh thu tháng này</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF2F2', color: '#dc2626' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{formatCurrency(stats.yearTotal)}</span>
              <span className={styles.statLabel}>Doanh thu năm</span>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className={styles.categorySection}>
          <h3 className={styles.sectionTitle}>Doanh thu theo danh mục</h3>
          <div className={styles.categoryGrid}>
            {Object.entries(revenueCategories).map(([key, config]) => {
              const data = categoryBreakdown[key] || { amount: 0, count: 0 };
              return (
                <div key={key} className={styles.categoryCard} style={{ borderLeftColor: config.color }}>
                  <div className={styles.categoryIcon} style={{ backgroundColor: config.bgColor, color: config.color }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </div>
                  <div className={styles.categoryInfo}>
                    <span className={styles.categoryName}>{config.label}</span>
                    <span className={styles.categoryAmount}>{formatCurrency(data.amount)}</span>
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
              <option value="tuition">Học phí</option>
              <option value="fee">Phí dịch vụ</option>
              <option value="other">Khác</option>
            </select>
            <select
              className={styles.filterSelect}
              value={filterDateRange}
              onChange={(e) => setFilterDateRange(e.target.value)}
            >
              <option value="all">Tất cả thời gian</option>
              <option value="today">Hôm nay</option>
              <option value="week">Tuần này</option>
              <option value="month">Tháng này</option>
              <option value="year">Năm nay</option>
            </select>
            {(filterCategory || filterDateRange !== 'all') && (
              <Button variant="ghost" size="sm" onClick={() => { setFilterCategory(''); setFilterDateRange('all'); }}>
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
                <th>Số hóa đơn</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRevenue.length === 0 ? (
                <tr>
                  <td colSpan="6" className={styles.emptyState}>
                    <div className={styles.emptyContent}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <line x1="12" y1="1" x2="12" y2="23" />
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                      </svg>
                      <span>Không có doanh thu nào</span>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedRevenue.map((item) => {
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
                        <span className={styles.invoiceNumber}>{item.invoiceNumber}</span>
                      </td>
                      <td>
                        <Badge variant="success">{item.status === 'completed' ? 'Hoàn thành' : 'Đang xử lý'}</Badge>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {filteredRevenue.length > pageSize && (
          <div className={styles.pagination}>
            <span className={styles.paginationInfo}>
              Hiển thị {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredRevenue.length)} của {filteredRevenue.length}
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

        <RevenueFormModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
          revenue={editingRevenue}
        />
      </div>
    </AdminLayout>
  );
};

export default RevenueManagement;
