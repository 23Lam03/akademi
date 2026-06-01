import { useState, useMemo } from 'react';
import StudentLayout from '../../../components/layout/StudentLayout/StudentLayout';
import { Card, Badge, Button } from '../../../components/ui';
import { mockTickets } from '../../../data/mock/mockTickets';
import TicketFormModal from './TicketFormModal';
import styles from './StudentSupport.module.css';

const StudentSupport = () => {
  const studentId = 'stu001';
  const [tickets, setTickets] = useState(
    mockTickets.filter(t => t.role === 'student').map(t => ({
      ...t,
      updates: [
        { date: t.createdAt, status: 'pending', message: 'Phiếu đã được tạo và đang chờ xử lý.' }
      ]
    }))
  );
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const kpis = useMemo(() => {
    const total = tickets.length;
    const pending = tickets.filter(t => t.status === 'pending').length;
    const resolved = tickets.filter(t => t.status === 'resolved').length;
    const closed = tickets.filter(t => t.status === 'closed').length;
    return { total, pending, resolved, closed };
  }, [tickets]);

  const getStatusConfig = (status) => {
    const configs = {
      pending: { label: 'Đang xử lý', variant: 'warning', icon: 'clock' },
      resolved: { label: 'Đã giải quyết', variant: 'success', icon: 'check' },
      closed: { label: 'Đóng', variant: 'default', icon: 'x' },
      in_progress: { label: 'Đang xử lý', variant: 'info', icon: 'loader' }
    };
    return configs[status] || configs.pending;
  };

  const getPriorityConfig = (priority) => {
    const configs = {
      low: { label: 'Thấp', variant: 'default' },
      medium: { label: 'Trung bình', variant: 'warning' },
      high: { label: 'Cao', variant: 'danger' }
    };
    return configs[priority] || configs.medium;
  };

  const handleCreateTicket = (newTicket) => {
    setTickets(prev => [newTicket, ...prev]);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleTicketClick = (ticket) => {
    setSelectedTicket(ticket);
  };

  const handleCloseDetail = () => {
    setSelectedTicket(null);
  };

  const getStatusIcon = (icon) => {
    switch (icon) {
      case 'clock':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        );
      case 'check':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        );
      case 'x':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        );
      case 'loader':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.spinning}>
            <line x1="12" y1="2" x2="12" y2="6" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
            <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
            <line x1="2" y1="12" x2="6" y2="12" />
            <line x1="18" y1="12" x2="22" y2="12" />
            <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
            <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
          </svg>
        );
      default:
        return null;
    }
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
            <span className={styles.current}>Hỗ trợ</span>
          </div>
          <div className={styles.headerTop}>
            <h1 className={styles.title}>Hỗ trợ</h1>
            <Button onClick={() => setIsFormOpen(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Tạo phiếu hỗ trợ
            </Button>
          </div>
        </div>

        <div className={styles.kpiRow}>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#3b82f620' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.total}</span>
                <span className={styles.kpiLabel}>Tổng ticket</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#f59e0b20' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.pending}</span>
                <span className={styles.kpiLabel}>Đang xử lý</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#10b98120' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.resolved}</span>
                <span className={styles.kpiLabel}>Đã giải quyết</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#6b728020' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.closed}</span>
                <span className={styles.kpiLabel}>Đóng</span>
              </div>
            </Card.Body>
          </Card>
        </div>

        <Card className={styles.ticketListCard}>
          <Card.Header title="Lịch sử phiếu hỗ trợ" />
          <Card.Body>
            {tickets.length > 0 ? (
              <div className={styles.ticketList}>
                {tickets.map((ticket) => {
                  const statusConfig = getStatusConfig(ticket.status);
                  const priorityConfig = getPriorityConfig(ticket.priority);
                  
                  return (
                    <div
                      key={ticket.id}
                      className={`${styles.ticketItem} ${selectedTicket?.id === ticket.id ? styles.selected : ''}`}
                      onClick={() => handleTicketClick(ticket)}
                    >
                      <div className={styles.ticketMain}>
                        <div className={styles.ticketCode}>{ticket.ticketCode}</div>
                        <h3 className={styles.ticketSubject}>{ticket.subject}</h3>
                        <p className={styles.ticketMessage}>{ticket.message}</p>
                        <div className={styles.ticketMeta}>
                          <Badge variant={priorityConfig.variant} size="sm">
                            {priorityConfig.label}
                          </Badge>
                          <Badge variant={statusConfig.variant} size="sm" icon={() => getStatusIcon(statusConfig.icon)}>
                            {statusConfig.label}
                          </Badge>
                          <span className={styles.ticketDate}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                              <line x1="16" y1="2" x2="16" y2="6" />
                              <line x1="8" y1="2" x2="8" y2="6" />
                              <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            {ticket.createdAt}
                          </span>
                        </div>
                      </div>
                      <div className={styles.ticketArrow}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <h3>Chưa có phiếu hỗ trợ nào</h3>
                <p>Tạo phiếu hỗ trợ mới để được giúp đỡ</p>
              </div>
            )}
          </Card.Body>
        </Card>

        {selectedTicket && (
          <div className={styles.detailOverlay} onClick={handleCloseDetail}>
            <Card className={styles.detailCard} onClick={e => e.stopPropagation()}>
              <Card.Header 
                title={`Chi tiết phiếu ${selectedTicket.ticketCode}`}
                actions={
                  <button className={styles.closeDetailBtn} onClick={handleCloseDetail}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                }
              />
              <Card.Body>
                <div className={styles.detailContent}>
                  <div className={styles.detailSection}>
                    <h4>Thông tin phiếu</h4>
                    <div className={styles.detailGrid}>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Chủ đề</span>
                        <span className={styles.detailValue}>{selectedTicket.subject}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Mức độ ưu tiên</span>
                        <Badge variant={getPriorityConfig(selectedTicket.priority).variant} size="sm">
                          {getPriorityConfig(selectedTicket.priority).label}
                        </Badge>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Trạng thái</span>
                        <Badge variant={getStatusConfig(selectedTicket.status).variant} size="sm">
                          {getStatusConfig(selectedTicket.status).label}
                        </Badge>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Ngày tạo</span>
                        <span className={styles.detailValue}>{selectedTicket.createdAt}</span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.detailSection}>
                    <h4>Nội dung</h4>
                    <p className={styles.detailMessage}>{selectedTicket.message}</p>
                  </div>

                  <div className={styles.detailSection}>
                    <h4>Trạng thái xử lý</h4>
                    <div className={styles.timeline}>
                      {selectedTicket.updates.map((update, index) => {
                        const statusConfig = getStatusConfig(update.status);
                        return (
                          <div key={index} className={styles.timelineItem}>
                            <div className={styles.timelineDot}>
                              {getStatusIcon(statusConfig.icon)}
                            </div>
                            <div className={styles.timelineContent}>
                              <div className={styles.timelineHeader}>
                                <Badge variant={statusConfig.variant} size="sm">
                                  {statusConfig.label}
                                </Badge>
                                <span className={styles.timelineDate}>{update.date}</span>
                              </div>
                              <p className={styles.timelineMessage}>{update.message}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </div>
        )}

        <TicketFormModal
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleCreateTicket}
        />

        {showSuccess && (
          <div className={styles.successToast}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>Tạo phiếu hỗ trợ thành công!</span>
          </div>
        )}
      </div>
    </StudentLayout>
  );
};

export default StudentSupport;
