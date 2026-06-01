import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Badge, SearchInput, Pagination } from '../../../components/ui';
import { mockTickets } from '../../../data/mock/mockTickets';
import styles from './SupportDashboard.module.css';

const TicketIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 12H15M9 8H15M9 16H12M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 5V15M5 10H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 9C1 9 4 3 9 3C14 3 17 9 17 9C17 9 14 15 9 15C4 15 1 9 1 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SupportDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [tickets, setTickets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const timer = setTimeout(() => {
      setTickets(mockTickets);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const filteredTickets = useMemo(() => {
    let filtered = [...tickets];

    if (searchTerm) {
      filtered = filtered.filter(t =>
        t.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(t => t.status === statusFilter);
    }

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(t => t.priority === priorityFilter);
    }

    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tickets, searchTerm, statusFilter, priorityFilter]);

  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const paginatedTickets = filteredTickets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const kpiData = useMemo(() => ({
    total: tickets.length,
    new: tickets.filter(t => t.status === 'new').length,
    inProgress: tickets.filter(t => t.status === 'in_progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
  }), [tickets]);

  const getStatusBadge = (status) => {
    const badges = {
      new: { label: 'Mới', color: 'red' },
      assigned: { label: 'Đã giao', color: 'orange' },
      in_progress: { label: 'Đang xử lý', color: 'blue' },
      resolved: { label: 'Đã giải quyết', color: 'green' },
      closed: { label: 'Đã đóng', color: 'gray' }
    };
    return badges[status] || badges.new;
  };

  const getPriorityBadge = (priority) => {
    const badges = {
      high: { label: 'Cao', color: 'red' },
      medium: { label: 'Trung bình', color: 'orange' },
      low: { label: 'Thấp', color: 'green' }
    };
    return badges[priority] || badges.medium;
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Hệ thống hỗ trợ</h1>
          <p className={styles.subtitle}>Quản lý ticket hỗ trợ và yêu cầu</p>
        </div>
        <Button variant="primary" icon={<PlusIcon />}>
          Tạo ticket
        </Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span>Quản trị</span>
        <span className={styles.separator}>/</span>
        <span>Hỗ trợ</span>
      </div>

      <div className={styles.kpiRow}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#eff6ff' }}>
            <TicketIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.total}</span>
            <span className={styles.kpiLabel}>Tổng ticket</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#fef2f2' }}>
            <span style={{ color: '#ef4444', fontWeight: 'bold', fontSize: '24px' }}>N</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.new}</span>
            <span className={styles.kpiLabel}>Mới</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#eff6ff' }}>
            <span style={{ color: '#3b82f6', fontWeight: 'bold', fontSize: '24px' }}>P</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.inProgress}</span>
            <span className={styles.kpiLabel}>Đang xử lý</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#f0fdf4' }}>
            <span style={{ color: '#22c55e', fontWeight: 'bold', fontSize: '24px' }}>R</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.resolved}</span>
            <span className={styles.kpiLabel}>Đã giải quyết</span>
          </div>
        </div>
      </div>

      <div className={styles.filters}>
        <SearchInput
          placeholder="Tìm kiếm ticket..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className={styles.filterSelect}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="new">Mới</option>
          <option value="assigned">Đã giao</option>
          <option value="in_progress">Đang xử lý</option>
          <option value="resolved">Đã giải quyết</option>
          <option value="closed">Đã đóng</option>
        </select>

        <select
          className={styles.filterSelect}
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="all">Tất cả mức ưu tiên</option>
          <option value="high">Cao</option>
          <option value="medium">Trung bình</option>
          <option value="low">Thấp</option>
        </select>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Chủ đề</th>
              <th>Người tạo</th>
              <th>Trạng thái</th>
              <th>Ưu tiên</th>
              <th>Ngày tạo</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTickets.length > 0 ? (
              paginatedTickets.map(ticket => {
                const statusBadge = getStatusBadge(ticket.status);
                const priorityBadge = getPriorityBadge(ticket.priority);
                return (
                  <tr key={ticket.id}>
                    <td>
                      <span className={styles.ticketId}>{ticket.id}</span>
                    </td>
                    <td>
                      <span className={styles.ticketSubject}>{ticket.subject}</span>
                    </td>
                    <td>
                      <div className={styles.creator}>
                        <span className={styles.creatorName}>{ticket.createdBy.name}</span>
                        <span className={styles.creatorRole}>{ticket.createdBy.role}</span>
                      </div>
                    </td>
                    <td>
                      <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
                    </td>
                    <td>
                      <Badge color={priorityBadge.color}>{priorityBadge.label}</Badge>
                    </td>
                    <td>
                      <span className={styles.date}>{ticket.createdAt}</span>
                    </td>
                    <td>
                      <button 
                        className={styles.actionBtn}
                        onClick={() => navigate(`/admin/support/${ticket.id}`)}
                      >
                        <EyeIcon />
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className={styles.emptyState}>
                  Không có ticket nào
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className={styles.paginationWrapper}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </div>
  );
};

export default SupportDashboard;
