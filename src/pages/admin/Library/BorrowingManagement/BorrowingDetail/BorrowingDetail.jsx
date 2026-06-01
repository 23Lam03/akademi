import { useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Badge } from '../../../../../components/ui';
import { mockBorrowings } from '../../../../../data/mock/mockBorrowings';
import styles from './BorrowingDetail.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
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

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const AlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const BorrowingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sendingReminder, setSendingReminder] = useState(false);

  const borrowing = useMemo(() => {
    return mockBorrowings.find(b => b.id === id);
  }, [id]);

  const getStatusConfig = (status) => {
    const configs = {
      borrowed: { label: 'Đang mượn', className: styles.statusBorrowed, icon: ClockIcon },
      returned: { label: 'Đã trả', className: styles.statusReturned, icon: CheckCircleIcon },
      overdue: { label: 'Quá hạn', className: styles.statusOverdue, icon: AlertIcon },
    };
    return configs[status] || configs.borrowed;
  };

  const statusConfig = borrowing ? getStatusConfig(borrowing.status) : null;

  const calculateDaysRemaining = () => {
    if (!borrowing) return 0;
    const today = new Date();
    const dueDate = new Date(borrowing.dueDate);
    const diff = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const handleCreateReturn = useCallback(() => {
    navigate(`/admin/library/returns`);
  }, [navigate]);

  const handleSendReminder = useCallback(async () => {
    setSendingReminder(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSendingReminder(false);
    alert('Đã gửi nhắc nhở đến học sinh!');
  }, []);

  if (!borrowing) {
    return (
      <AdminLayout>
        <div className={styles.page}>
          <div className={styles.notFound}>
            <h2>Không tìm thấy phiếu mượn</h2>
            <Button variant="secondary" icon={ArrowLeftIcon} onClick={() => navigate('/admin/library/borrowings')}>
              Quay lại
            </Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const daysRemaining = calculateDaysRemaining();

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <Button variant="ghost" icon={ArrowLeftIcon} onClick={() => navigate('/admin/library/borrowings')}>
            Quay lại
          </Button>
          <div className={styles.headerRight}>
            {borrowing.status !== 'returned' && (
              <>
                <Button variant="secondary" onClick={handleCreateReturn}>
                  Tạo phiếu trả
                </Button>
                {borrowing.status === 'overdue' && (
                  <Button variant="primary" icon={SendIcon} onClick={handleSendReminder} loading={sendingReminder}>
                    Gửi nhắc nhở
                  </Button>
                )}
              </>
            )}
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.mainInfo}>
            <div className={styles.borrowingHeader}>
              <div>
                <h1 className={styles.title}>Phiếu mượn {borrowing.borrowCode}</h1>
                <p className={styles.subtitle}>Ngày tạo: {new Date(borrowing.createdAt).toLocaleDateString('vi-VN')}</p>
              </div>
              <span className={`${styles.statusBadge} ${statusConfig.className}`}>
                {statusConfig.label}
              </span>
            </div>

            <div className={styles.infoCards}>
              <div className={styles.infoCard}>
                <div className={styles.infoCardHeader}>
                  <UserIcon />
                  <h3>Thông tin học sinh</h3>
                </div>
                <div className={styles.infoCardBody}>
                  <div className={styles.infoRow}>
                    <span className={styles.infoLabel}>Họ tên</span>
                    <span className={styles.infoValue}>{borrowing.studentName}</span>
                  </div>
                  <div className={styles.infoRow}>
                    <span className={styles.infoLabel}>Mã HS</span>
                    <span className={styles.infoValue}>{borrowing.studentCode}</span>
                  </div>
                  <div className={styles.infoRow}>
                    <span className={styles.infoLabel}>Lớp</span>
                    <span className={styles.infoValue}>{borrowing.className}</span>
                  </div>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoCardHeader}>
                  <BookIcon />
                  <h3>Thông tin sách</h3>
                </div>
                <div className={styles.infoCardBody}>
                  <div className={styles.infoRow}>
                    <span className={styles.infoLabel}>Tên sách</span>
                    <span className={styles.infoValue}>{borrowing.bookTitle}</span>
                  </div>
                  <div className={styles.infoRow}>
                    <span className={styles.infoLabel}>Mã sách</span>
                    <span className={styles.infoValue}>{borrowing.bookCode}</span>
                  </div>
                  <div className={styles.infoRow}>
                    <span className={styles.infoLabel}>Tác giả</span>
                    <span className={styles.infoValue}>{borrowing.author}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoCardHeader}>
                <CalendarIcon />
                <h3>Thông tin mượn trả</h3>
              </div>
              <div className={styles.infoCardBody}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Ngày mượn</span>
                  <span className={styles.infoValue}>{borrowing.borrowDate}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Hạn trả</span>
                  <span className={styles.infoValue}>{borrowing.dueDate}</span>
                </div>
                {borrowing.returnDate && (
                  <div className={styles.infoRow}>
                    <span className={styles.infoLabel}>Ngày trả</span>
                    <span className={styles.infoValue}>{borrowing.returnDate}</span>
                  </div>
                )}
                {borrowing.notes && (
                  <div className={styles.infoRow}>
                    <span className={styles.infoLabel}>Ghi chú</span>
                    <span className={styles.infoValue}>{borrowing.notes}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className={styles.sidebar}>
            <div className={styles.timelineCard}>
              <h3 className={styles.cardTitle}>Timeline</h3>
              <div className={styles.timeline}>
                <div className={styles.timelineItem}>
                  <div className={`${styles.timelineDot} ${styles.timelineCompleted}`}>
                    <CheckCircleIcon />
                  </div>
                  <div className={styles.timelineContent}>
                    <span className={styles.timelineLabel}>Ngày mượn</span>
                    <span className={styles.timelineDate}>{borrowing.borrowDate}</span>
                  </div>
                </div>
                <div className={`${styles.timelineItem} ${borrowing.status === 'overdue' ? styles.timelineWarning : ''}`}>
                  <div className={`${styles.timelineDot} ${borrowing.status === 'overdue' ? styles.timelineWarning : styles.timelineActive}`}>
                    <ClockIcon />
                  </div>
                  <div className={styles.timelineContent}>
                    <span className={styles.timelineLabel}>Hạn trả</span>
                    <span className={styles.timelineDate}>{borrowing.dueDate}</span>
                    {borrowing.status === 'borrowed' && (
                      <span className={styles.timelineBadge}>
                        {daysRemaining > 0 ? `Còn ${daysRemaining} ngày` : 'Hết hạn hôm nay'}
                      </span>
                    )}
                    {borrowing.status === 'overdue' && (
                      <span className={`${styles.timelineBadge} ${styles.timelineOverdue}`}>
                        Quá hạn {Math.abs(daysRemaining)} ngày
                      </span>
                    )}
                  </div>
                </div>
                {borrowing.returnDate && (
                  <div className={styles.timelineItem}>
                    <div className={`${styles.timelineDot} ${styles.timelineCompleted}`}>
                      <CheckCircleIcon />
                    </div>
                    <div className={styles.timelineContent}>
                      <span className={styles.timelineLabel}>Ngày trả</span>
                      <span className={styles.timelineDate}>{borrowing.returnDate}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {borrowing.status !== 'returned' && (
              <div className={styles.actionsCard}>
                <h3 className={styles.cardTitle}>Hành động</h3>
                <div className={styles.actionButtons}>
                  <Button variant="primary" onClick={handleCreateReturn}>
                    Tạo phiếu trả
                  </Button>
                  {borrowing.status === 'overdue' && (
                    <Button variant="secondary" icon={SendIcon} onClick={handleSendReminder} loading={sendingReminder}>
                      Gửi nhắc nhở
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default BorrowingDetail;
