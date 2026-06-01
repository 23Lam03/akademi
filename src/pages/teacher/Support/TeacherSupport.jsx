import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Badge } from '../../../components/ui';
import { mockTickets } from '../../../data/mock/mockTickets';
import styles from './TeacherSupport.module.css';

const TicketIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 10H12M8 6H12M8 14H10M4 4H16C17.1046 4 18 4.89543 18 6V16C18 17.1046 17.1046 18 16 18H4C2.89543 18 2 17.1046 2 16V6C2 4.89543 2.89543 4 4 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TeacherSupport = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const teacherTickets = mockTickets.filter(t => 
        t.assignedTo?.id === 'teacher001' || t.status === 'new'
      );
      setTickets(teacherTickets);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const kpiData = useMemo(() => ({
    total: tickets.length,
    inProgress: tickets.filter(t => t.status === 'in_progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
  }), [tickets]);

  const getStatusBadge = (status) => {
    const badges = {
      new: { label: 'Mới', color: 'red' },
      assigned: { label: 'Đã giao', color: 'orange' },
      in_progress: { label: 'Đang xử lý', color: 'blue' },
      resolved: { label: 'Đã giải quyết', color: 'green' },
    };
    return badges[status] || badges.new;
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
        <h1 className={styles.title}>Hỗ trợ</h1>
        <p className={styles.subtitle}>Quản lý yêu cầu hỗ trợ được giao</p>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/teacher/dashboard')}>Trang chủ</span>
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
          <div className={styles.kpiIcon} style={{ backgroundColor: '#eff6ff' }}>
            <span style={{ color: '#3b82f6', fontWeight: 'bold', fontSize: '20px' }}>P</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.inProgress}</span>
            <span className={styles.kpiLabel}>Đang xử lý</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#f0fdf4' }}>
            <span style={{ color: '#22c55e', fontWeight: 'bold', fontSize: '20px' }}>R</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.resolved}</span>
            <span className={styles.kpiLabel}>Đã giải quyết</span>
          </div>
        </div>
      </div>

      <div className={styles.ticketList}>
        {tickets.length > 0 ? (
          tickets.map(ticket => {
            const statusBadge = getStatusBadge(ticket.status);
            return (
              <div key={ticket.id} className={styles.ticketCard}>
                <div className={styles.ticketHeader}>
                  <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
                  <span className={styles.ticketId}>{ticket.id}</span>
                </div>
                <h3 className={styles.ticketSubject}>{ticket.subject}</h3>
                <p className={styles.ticketDescription}>{ticket.description}</p>
                <div className={styles.ticketMeta}>
                  <span>Người tạo: {ticket.requesterName}</span>
                  <span>{ticket.createdAt}</span>
                </div>
              </div>
            );
          })
        ) : (
          <div className={styles.emptyState}>
            <TicketIcon />
            <span>Không có ticket nào được giao</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherSupport;
