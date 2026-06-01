import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Badge, SearchInput, Pagination } from '../../../components/ui';
import { mockActivities } from '../../../data/mock/mockActivities';
import ActivityFormModal from './ActivityFormModal';
import styles from './ActivityList.module.css';

const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 2V6M8 2V6M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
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

const ActivityList = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const timer = setTimeout(() => {
      setActivities(mockActivities);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const filteredActivities = useMemo(() => {
    let filtered = [...activities];

    if (searchTerm) {
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(a => a.status === statusFilter);
    }

    return filtered.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
  }, [activities, searchTerm, statusFilter]);

  const totalPages = Math.ceil(filteredActivities.length / itemsPerPage);
  const paginatedActivities = filteredActivities.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const kpiData = useMemo(() => ({
    total: activities.length,
    upcoming: activities.filter(a => a.status === 'upcoming').length,
    active: activities.filter(a => a.status === 'active').length,
    completed: activities.filter(a => a.status === 'completed').length,
  }), [activities]);

  const handleCreateActivity = (newActivity) => {
    const activity = {
      ...newActivity,
      id: `act${Date.now()}`,
    };
    setActivities([activity, ...activities]);
    setShowModal(false);
  };

  const getStatusBadge = (status) => {
    const badges = {
      upcoming: { label: 'Sắp tới', color: 'blue' },
      active: { label: 'Đang diễn ra', color: 'green' },
      completed: { label: 'Đã kết thúc', color: 'gray' }
    };
    return badges[status] || badges.upcoming;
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
          <h1 className={styles.title}>Quản lý hoạt động ngoại khóa</h1>
          <p className={styles.subtitle}>Theo dõi và quản lý các hoạt động ngoại khóa</p>
        </div>
        <Button variant="primary" onClick={() => setShowModal(true)} icon={<PlusIcon />}>
          Tạo hoạt động
        </Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span>Quản trị</span>
        <span className={styles.separator}>/</span>
        <span>Hoạt động</span>
      </div>

      <div className={styles.kpiRow}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#eff6ff' }}>
            <CalendarIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.total}</span>
            <span className={styles.kpiLabel}>Tổng hoạt động</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#f0fdf4' }}>
            <span style={{ color: '#22c55e', fontWeight: 'bold', fontSize: '24px' }}>↑</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.upcoming}</span>
            <span className={styles.kpiLabel}>Sắp tới</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#fef3c7' }}>
            <span style={{ color: '#f59e0b', fontWeight: 'bold', fontSize: '24px' }}>●</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.active}</span>
            <span className={styles.kpiLabel}>Đang diễn ra</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#f3f4f6' }}>
            <span style={{ color: '#6b7280', fontWeight: 'bold', fontSize: '24px' }}>✓</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.completed}</span>
            <span className={styles.kpiLabel}>Đã kết thúc</span>
          </div>
        </div>
      </div>

      <div className={styles.filters}>
        <SearchInput
          placeholder="Tìm kiếm hoạt động..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className={styles.filterSelect}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="upcoming">Sắp tới</option>
          <option value="active">Đang diễn ra</option>
          <option value="completed">Đã kết thúc</option>
        </select>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Hoạt động</th>
              <th>Thời gian</th>
              <th>Địa điểm</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedActivities.length > 0 ? (
              paginatedActivities.map(activity => {
                const statusBadge = getStatusBadge(activity.status);
                return (
                  <tr key={activity.id}>
                    <td>
                      <div className={styles.activityInfo}>
                        <span className={styles.activityTitle}>{activity.title}</span>
                        <span className={styles.activityParticipants}>{activity.participants}</span>
                      </div>
                    </td>
                    <td>
                      <div className={styles.dateRange}>
                        <span>{activity.startDate}</span>
                        {activity.startDate !== activity.endDate && (
                          <span> - {activity.endDate}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={styles.location}>{activity.location}</span>
                    </td>
                    <td>
                      <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
                    </td>
                    <td>
                      <button 
                        className={styles.actionBtn}
                        onClick={() => navigate(`/admin/activities/${activity.id}`)}
                      >
                        <EyeIcon />
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="5" className={styles.emptyState}>
                  Không có hoạt động nào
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

      {showModal && (
        <ActivityFormModal
          onClose={() => setShowModal(false)}
          onSubmit={handleCreateActivity}
        />
      )}
    </div>
  );
};

export default ActivityList;
