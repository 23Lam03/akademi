import { useState, useMemo } from 'react';
import StudentLayout from '../../../components/layout/StudentLayout/StudentLayout';
import { Card, Badge, Button, Input } from '../../../components/ui';
import { mockNotifications } from '../../../data/mock/mockNotifications';
import styles from './StudentNotifications.module.css';

const StudentNotifications = () => {
  const studentId = 'stu001';
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const studentNotifications = useMemo(() => {
    return notifications.filter(n => n.targetRole === 'student' || n.targetRole === 'all');
  }, [notifications]);

  const filteredNotifications = useMemo(() => {
    let filtered = studentNotifications;
    
    if (filter === 'unread') {
      filtered = filtered.filter(n => !n.isRead);
    } else if (filter === 'urgent') {
      filtered = filtered.filter(n => n.title.toLowerCase().includes('khẩn') || n.message.toLowerCase().includes('khẩn'));
    }
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(n => 
        n.title.toLowerCase().includes(term) || 
        n.message.toLowerCase().includes(term)
      );
    }
    
    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [studentNotifications, filter, searchTerm]);

  const totalPages = Math.ceil(filteredNotifications.length / itemsPerPage);
  const paginatedNotifications = filteredNotifications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const kpis = useMemo(() => {
    const total = studentNotifications.length;
    const unread = studentNotifications.filter(n => !n.isRead).length;
    const today = studentNotifications.filter(n => {
      const today = new Date().toISOString().split('T')[0];
      return n.createdAt.startsWith(today);
    }).length;
    const urgent = studentNotifications.filter(n => 
      n.title.toLowerCase().includes('khẩn') || n.message.toLowerCase().includes('khẩn')
    ).length;
    return { total, unread, today, urgent };
  }, [studentNotifications]);

  const getTypeIcon = (title, message) => {
    const text = (title + ' ' + message).toLowerCase();
    if (text.includes('thi') || text.includes('kiểm tra')) return 'exam';
    if (text.includes('điểm') || text.includes('kết quả')) return 'grade';
    if (text.includes('học phí') || text.includes('thanh toán')) return 'payment';
    if (text.includes('thư viện') || text.includes('sách')) return 'library';
    if (text.includes('hoạt động') || text.includes('ngoại khóa')) return 'activity';
    if (text.includes('lịch')) return 'schedule';
    return 'announcement';
  };

  const getTypeColor = (type) => {
    const colors = {
      exam: '#f59e0b',
      grade: '#10b981',
      payment: '#ef4444',
      library: '#8b5cf6',
      activity: '#06b6d4',
      schedule: '#3b82f6',
      announcement: '#6b7280',
    };
    return colors[type] || '#6b7280';
  };

  const handleMarkAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
    setExpandedId(id);
  };

  const handleToggleExpand = (id) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setNotifications(prev => prev.map(n => 
        n.id === id ? { ...n, isRead: true } : n
      ));
      setExpandedId(id);
    }
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffHours < 1) return 'Vừa xong';
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;
    return date.toLocaleDateString('vi-VN');
  };

  return (
    <StudentLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.breadcrumb}>
            <span>Trang chủ</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span>Học sinh</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span className={styles.current}>Thông báo</span>
          </div>
          <h1 className={styles.title}>Thông báo</h1>
        </div>

        <div className={styles.kpiRow}>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#3b82f620' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.total}</span>
                <span className={styles.kpiLabel}>Tổng thông báo</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#ef444420' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.unread}</span>
                <span className={styles.kpiLabel}>Chưa đọc</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#10b98120' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.today}</span>
                <span className={styles.kpiLabel}>Hôm nay</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#f59e0b20' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.urgent}</span>
                <span className={styles.kpiLabel}>Khẩn cấp</span>
              </div>
            </Card.Body>
          </Card>
        </div>

        <Card className={styles.filterCard}>
          <Card.Body>
            <div className={styles.filterTop}>
              <div className={styles.searchWrapper}>
                <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <Input
                  type="text"
                  placeholder="Tìm kiếm thông báo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={styles.searchInput}
                />
              </div>
              {kpis.unread > 0 && (
                <Button variant="outline" onClick={handleMarkAllRead}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 11 12 14 22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                  Đánh dấu tất cả đã đọc
                </Button>
              )}
            </div>
            <div className={styles.filterTabs}>
              <button
                className={`${styles.filterTab} ${filter === 'all' ? styles.active : ''}`}
                onClick={() => { setFilter('all'); setCurrentPage(1); }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" />
                  <line x1="3" y1="12" x2="3.01" y2="12" />
                  <line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
                Tất cả
                <Badge size="sm">{kpis.total}</Badge>
              </button>
              <button
                className={`${styles.filterTab} ${filter === 'unread' ? styles.active : ''}`}
                onClick={() => { setFilter('unread'); setCurrentPage(1); }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                Chưa đọc
                <Badge size="sm" variant="danger">{kpis.unread}</Badge>
              </button>
              <button
                className={`${styles.filterTab} ${filter === 'urgent' ? styles.active : ''}`}
                onClick={() => { setFilter('urgent'); setCurrentPage(1); }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                Khẩn cấp
                <Badge size="sm" variant="warning">{kpis.urgent}</Badge>
              </button>
            </div>
          </Card.Body>
        </Card>

        <div className={styles.notificationList}>
          {paginatedNotifications.length > 0 ? (
            paginatedNotifications.map((notification) => {
              const type = getTypeIcon(notification.title, notification.message);
              const typeColor = getTypeColor(type);
              const isExpanded = expandedId === notification.id;
              
              return (
                <Card
                  key={notification.id}
                  className={`${styles.notificationCard} ${!notification.isRead ? styles.unread : ''}`}
                  onClick={() => handleToggleExpand(notification.id)}
                >
                  <Card.Body>
                    <div className={styles.notificationContent}>
                      <div
                        className={styles.iconWrapper}
                        style={{ backgroundColor: `${typeColor}15` }}
                      >
                        {type === 'exam' && (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={typeColor} strokeWidth="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                            <line x1="16" y1="17" x2="8" y2="17" />
                          </svg>
                        )}
                        {type === 'grade' && (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={typeColor} strokeWidth="2">
                            <line x1="18" y1="20" x2="18" y2="10" />
                            <line x1="12" y1="20" x2="12" y2="4" />
                            <line x1="6" y1="20" x2="6" y2="14" />
                          </svg>
                        )}
                        {type === 'payment' && (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={typeColor} strokeWidth="2">
                            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                            <line x1="1" y1="10" x2="23" y2="10" />
                          </svg>
                        )}
                        {type === 'library' && (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={typeColor} strokeWidth="2">
                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                          </svg>
                        )}
                        {type === 'activity' && (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={typeColor} strokeWidth="2">
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                          </svg>
                        )}
                        {type === 'schedule' && (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={typeColor} strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                        )}
                        {type === 'announcement' && (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={typeColor} strokeWidth="2">
                            <path d="M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3zm-8.27 4a2 2 0 0 1-3.46 0" />
                          </svg>
                        )}
                      </div>
                      <div className={styles.notificationInfo}>
                        <div className={styles.notificationHeader}>
                          <h3 className={styles.notificationTitle}>{notification.title}</h3>
                          {!notification.isRead && <span className={styles.unreadDot} />}
                        </div>
                        <p className={`${styles.notificationMessage} ${isExpanded ? styles.expanded : ''}`}>
                          {notification.message}
                        </p>
                        <div className={styles.notificationMeta}>
                          <Badge size="sm" style={{ backgroundColor: `${typeColor}15`, color: typeColor }}>
                            {type === 'exam' && 'Thi cử'}
                            {type === 'grade' && 'Điểm số'}
                            {type === 'payment' && 'Học phí'}
                            {type === 'library' && 'Thư viện'}
                            {type === 'activity' && 'Hoạt động'}
                            {type === 'schedule' && 'Lịch biểu'}
                            {type === 'announcement' && 'Thông báo'}
                          </Badge>
                          <span className={styles.notificationTime}>{formatDate(notification.createdAt)}</span>
                        </div>
                      </div>
                      {!notification.isRead && (
                        <button
                          className={styles.markReadBtn}
                          onClick={(e) => { e.stopPropagation(); handleMarkAsRead(notification.id); }}
                          title="Đánh dấu đã đọc"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              );
            })
          ) : (
            <Card className={styles.emptyCard}>
              <Card.Body>
                <div className={styles.emptyState}>
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                  <h3>Không có thông báo nào</h3>
                  <p>
                    {filter === 'unread' && 'Bạn đã đọc tất cả thông báo'}
                    {filter === 'urgent' && 'Không có thông báo khẩn cấp'}
                    {filter === 'all' && searchTerm && 'Không tìm thấy thông báo phù hợp'}
                    {filter === 'all' && !searchTerm && 'Danh sách thông báo trống'}
                  </p>
                </div>
              </Card.Body>
            </Card>
          )}
        </div>

        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              className={styles.pageBtn}
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Trước
            </button>
            <div className={styles.pageNumbers}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`${styles.pageNumber} ${currentPage === page ? styles.active : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
            </div>
            <button
              className={styles.pageBtn}
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
            >
              Sau
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </StudentLayout>
  );
};

export default StudentNotifications;
