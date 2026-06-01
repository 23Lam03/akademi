import { useState } from 'react';
import { Link } from 'react-router-dom';
import StudentLayout from '../../../components/layout/StudentLayout/StudentLayout';
import { Card, Badge } from '../../../components/ui';
import { StatsCard } from '../../../components/common';
import { mockBorrowings } from '../../../data/mock/mockBorrowings';
import { mockStudents } from '../../../data/mock/mockStudents';
import styles from './Library.module.css';

// Demo student ID (first student)
const DEMO_STUDENT_ID = mockStudents[0]?.id || 'hs001';

const getDaysUntilDue = (dueDate) => {
  if (!dueDate) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
};

const Library = () => {
  // Get borrowings for demo student
  const studentBorrowings = mockBorrowings.filter(
    (b) => b.studentId === DEMO_STUDENT_ID && b.status !== 'returned'
  );
  const overdueBorrowings = studentBorrowings.filter((b) => b.status === 'overdue');
  const totalFines = overdueBorrowings.reduce((sum, b) => sum + (b.fineAmount || 0), 0);
  
  // Get books due within 3 days
  const upcomingDue = studentBorrowings
    .filter((b) => {
      const daysLeft = getDaysUntilDue(b.dueDate);
      return daysLeft >= 0 && daysLeft <= 3 && b.status !== 'overdue';
    })
    .slice(0, 5);

  const quickActions = [
    {
      title: 'Danh mục sách',
      description: 'Xem tất cả sách có sẵn',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      ),
      link: '/student/library/books',
      color: 'primary',
    },
    {
      title: 'Sách đang mượn',
      description: 'Xem sách bạn đang mượn',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      link: '/student/library/borrowed',
      color: 'success',
    },
    {
      title: 'Lịch sử mượn trả',
      description: 'Xem lịch sử mượn sách',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      link: '/student/library/history',
      color: 'warning',
    },
    {
      title: 'Thư viện số',
      description: 'Tài liệu số, video, bài giảng',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
          <line x1="7" y1="2" x2="7" y2="22" />
          <line x1="17" y1="2" x2="17" y2="22" />
          <line x1="2" y1="12" x2="22" y2="12" />
        </svg>
      ),
      link: '/student/library/digital',
      color: 'danger',
    },
  ];

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN');
  };

  return (
    <StudentLayout>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Thư viện của tôi</h1>
          <p className={styles.subtitle}>
            Chào mừng {mockStudents[0]?.fullName || 'học sinh'} đến với thư viện trường
          </p>
        </div>

        {/* KPI Row */}
        <div className={styles.statsGrid}>
          <StatsCard
            title="Sách đang mượn"
            value={studentBorrowings.length}
            color="primary"
            icon={() => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            )}
          />
          <StatsCard
            title="Sách quá hạn"
            value={overdueBorrowings.length}
            color="danger"
            icon={() => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            )}
          />
          <StatsCard
            title="Tiền phạt"
            value={`${totalFines.toLocaleString()}đ`}
            color="warning"
            icon={() => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            )}
          />
        </div>

        {/* Quick Actions */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Thao tác nhanh</h2>
          <div className={styles.quickActions}>
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className={`${styles.quickActionCard} ${styles[action.color]}`}
              >
                <div className={styles.quickActionIcon}>{action.icon}</div>
                <div className={styles.quickActionContent}>
                  <h3 className={styles.quickActionTitle}>{action.title}</h3>
                  <p className={styles.quickActionDesc}>{action.description}</p>
                </div>
                <div className={styles.quickActionArrow}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.widgetsRow}>
          {/* Books Currently Borrowed */}
          <Card className={styles.widget}>
            <Card.Header
              title="Sách đang mượn"
              icon={() => (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              )}
              actions={
                <Link to="/student/library/borrowed" className={styles.viewAllLink}>
                  Xem tất cả
                </Link>
              }
            />
            <Card.Body>
              {studentBorrowings.length === 0 ? (
                <div className={styles.emptyWidget}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                  <p>Bạn chưa mượn sách nào</p>
                  <Link to="/student/library/books" className={styles.browseLink}>
                    Duyệt sách
                  </Link>
                </div>
              ) : (
                <div className={styles.borrowedList}>
                  {studentBorrowings.slice(0, 5).map((borrowing) => (
                    <div key={borrowing.id} className={styles.borrowedItem}>
                      <div className={styles.borrowedInfo}>
                        <span className={styles.borrowedTitle}>{borrowing.bookTitle}</span>
                        <span className={styles.borrowedMeta}>
                          Mượn: {formatDate(borrowing.borrowDate)}
                        </span>
                      </div>
                      <Badge
                        variant={borrowing.status === 'overdue' ? 'danger' : 'success'}
                        size="sm"
                      >
                        {borrowing.status === 'overdue' ? 'Quá hạn' : 'Đang mượn'}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>

          {/* Upcoming Due */}
          <Card className={styles.widget}>
            <Card.Header
              title="Sắp đến hạn trả"
              subtitle="Trong 3 ngày tới"
              icon={() => (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              )}
              actions={
                <Link to="/student/library/borrowed" className={styles.viewAllLink}>
                  Xem tất cả
                </Link>
              }
            />
            <Card.Body>
              {upcomingDue.length === 0 ? (
                <div className={styles.emptyWidget}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <p>Không có sách sắp đến hạn</p>
                </div>
              ) : (
                <div className={styles.dueList}>
                  {upcomingDue.map((borrowing) => {
                    const daysLeft = getDaysUntilDue(borrowing.dueDate);
                    return (
                      <div key={borrowing.id} className={styles.dueItem}>
                        <div className={styles.dueInfo}>
                          <span className={styles.dueTitle}>{borrowing.bookTitle}</span>
                          <span className={styles.dueDate}>
                            Hạn: {formatDate(borrowing.dueDate)}
                          </span>
                        </div>
                        <div className={`${styles.dueBadge} ${daysLeft <= 1 ? styles.urgent : ''}`}>
                          {daysLeft === 0 ? 'Hôm nay' : `${daysLeft} ngày`}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card.Body>
          </Card>
        </div>

        {/* Overdue Notifications */}
        {overdueBorrowings.length > 0 && (
          <Card className={styles.overdueNotification}>
            <Card.Body>
              <div className={styles.overdueContent}>
                <div className={styles.overdueIcon}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <div className={styles.overdueText}>
                  <h3 className={styles.overdueTitle}>
                    Thông báo quá hạn
                  </h3>
                  <p className={styles.overdueDesc}>
                    Bạn có <strong>{overdueBorrowings.length}</strong> sách đang quá hạn. 
                    Vui lòng trả sách và nộp phạt <strong>{totalFines.toLocaleString()}đ</strong> để tránh bị tạm ngừng mượn sách.
                  </p>
                </div>
                <Link to="/student/library/borrowed" className={styles.overdueAction}>
                  Xem chi tiết
                </Link>
              </div>
            </Card.Body>
          </Card>
        )}
      </div>
    </StudentLayout>
  );
};

export default Library;
