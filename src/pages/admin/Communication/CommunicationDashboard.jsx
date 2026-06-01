import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../../components/ui';
import { mockNotifications } from '../../../data/mock/mockNotifications';
import { mockTickets } from '../../../data/mock/mockTickets';
import { mockActivities } from '../../../data/mock/mockActivities';
import { mockClubs } from '../../../data/mock/mockClubs';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Pie, Bar } from 'react-chartjs-2';
import styles from './CommunicationDashboard.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const BellIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MessageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TicketIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 12H15M9 8H15M9 16H12M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ActivityIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const NotificationDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const kpiData = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayMessages = mockNotifications.filter(n => 
      n.createdAt.startsWith(today)
    ).length;
    const openTickets = mockTickets.filter(t => 
      t.status === 'new' || t.status === 'assigned' || t.status === 'in_progress'
    ).length;
    const activeActivities = mockActivities.filter(a => 
      a.status === 'active' || a.status === 'upcoming'
    ).length;

    return {
      totalNotifications: mockNotifications.length,
      todayMessages,
      openTickets,
      activeActivities
    };
  }, []);

  const notificationChartData = useMemo(() => {
    const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    const data = [8, 12, 15, 10, 18, 22, 25, 20, 28, 24, 30, 35];

    return {
      labels: months,
      datasets: [
        {
          label: 'Thông báo',
          data: data,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4,
        }
      ]
    };
  }, []);

  const ticketChartData = useMemo(() => {
    const statusCounts = {
      new: mockTickets.filter(t => t.status === 'new').length,
      assigned: mockTickets.filter(t => t.status === 'assigned').length,
      in_progress: mockTickets.filter(t => t.status === 'in_progress').length,
      resolved: mockTickets.filter(t => t.status === 'resolved').length,
      closed: mockTickets.filter(t => t.status === 'closed').length,
    };

    return {
      labels: ['Mới', 'Đã giao', 'Đang xử lý', 'Đã giải quyết', 'Đã đóng'],
      datasets: [
        {
          data: [statusCounts.new, statusCounts.assigned, statusCounts.in_progress, statusCounts.resolved, statusCounts.closed],
          backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6', '#22c55e', '#6b7280'],
          borderWidth: 0,
        }
      ]
    };
  }, []);

  const activityChartData = useMemo(() => {
    const typeCounts = {
      sports: mockActivities.filter(a => a.title.toLowerCase().includes('thể thao') || a.title.toLowerCase().includes('bóng')).length,
      art: mockActivities.filter(a => a.title.toLowerCase().includes('văn') || a.title.toLowerCase().includes('nghệ')).length,
      academic: mockActivities.filter(a => a.title.toLowerCase().includes('thi') || a.title.toLowerCase().includes('học')).length,
      volunteer: mockActivities.filter(a => a.title.toLowerCase().includes('tình nguyện')).length,
      soft_skills: mockActivities.filter(a => a.title.toLowerCase().includes('workshop') || a.title.toLowerCase().includes('kỹ năng')).length,
    };

    return {
      labels: ['Thể thao', 'Nghệ thuật', 'Học thuật', 'Tình nguyện', 'Kỹ năng'],
      datasets: [
        {
          label: 'Hoạt động',
          data: [typeCounts.sports || 5, typeCounts.art || 3, typeCounts.academic || 8, typeCounts.volunteer || 4, typeCounts.soft_skills || 3],
          backgroundColor: '#8b5cf6',
          borderRadius: 8,
        }
      ]
    };
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { grid: { display: false } }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right', labels: { boxWidth: 12, padding: 8 } },
    }
  };

  const recentNotifications = useMemo(() => {
    return [...mockNotifications]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, []);

  const newTickets = useMemo(() => {
    return mockTickets
      .filter(t => t.status === 'new')
      .slice(0, 5);
  }, []);

  const upcomingActivities = useMemo(() => {
    return mockActivities
      .filter(a => a.status === 'upcoming')
      .slice(0, 4);
  }, []);

  const featuredClubs = useMemo(() => {
    return mockClubs.slice(0, 3);
  }, []);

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
          <h1 className={styles.title}>Communication Dashboard</h1>
          <p className={styles.subtitle}>Tổng quan hệ thống thông tin liên lạc</p>
        </div>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span>Quản trị</span>
        <span className={styles.separator}>/</span>
        <span>Thông báo</span>
      </div>

      <div className={styles.kpiRow}>
        <div className={styles.kpiCard} onClick={() => navigate('/admin/notifications')}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#eff6ff' }}>
            <BellIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.totalNotifications}</span>
            <span className={styles.kpiLabel}>Tổng thông báo</span>
          </div>
        </div>

        <div className={styles.kpiCard} onClick={() => navigate('/admin/messages')}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#f0fdf4' }}>
            <MessageIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.todayMessages}</span>
            <span className={styles.kpiLabel}>Tin nhắn hôm nay</span>
          </div>
        </div>

        <div className={styles.kpiCard} onClick={() => navigate('/admin/support')}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#fffbeb' }}>
            <TicketIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.openTickets}</span>
            <span className={styles.kpiLabel}>Ticket mở</span>
          </div>
        </div>

        <div className={styles.kpiCard} onClick={() => navigate('/admin/activities')}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#faf5ff' }}>
            <ActivityIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.activeActivities}</span>
            <span className={styles.kpiLabel}>Hoạt động đang diễn ra</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsRow}>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Thông báo theo tháng</h3>
          <div className={styles.chartContainer}>
            <Line data={notificationChartData} options={chartOptions} />
          </div>
        </div>

        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Ticket theo trạng thái</h3>
          <div className={styles.chartContainer}>
            <Pie data={ticketChartData} options={pieOptions} />
          </div>
        </div>

        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Hoạt động theo loại</h3>
          <div className={styles.chartContainer}>
            <Bar data={activityChartData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className={styles.widgetsRow}>
        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <h3 className={styles.widgetTitle}>Thông báo mới</h3>
            <button 
              className={styles.viewAllBtn}
              onClick={() => navigate('/admin/notifications')}
            >
              Xem tất cả
            </button>
          </div>
          <div className={styles.widgetContent}>
            {recentNotifications.map(notification => (
              <div 
                key={notification.id} 
                className={styles.notificationItem}
                onClick={() => navigate(`/admin/notifications/${notification.id}`)}
              >
                <div className={`${styles.notificationDot} ${notification.isRead ? '' : styles.unread}`} />
                <div className={styles.notificationInfo}>
                  <span className={styles.notificationTitle}>{notification.title}</span>
                  <span className={styles.notificationTime}>{notification.createdAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <h3 className={styles.widgetTitle}>Ticket mới</h3>
            <button 
              className={styles.viewAllBtn}
              onClick={() => navigate('/admin/support')}
            >
              Xem tất cả
            </button>
          </div>
          <div className={styles.widgetContent}>
            {newTickets.map(ticket => (
              <div 
                key={ticket.id} 
                className={styles.ticketItem}
                onClick={() => navigate(`/admin/support/${ticket.id}`)}
              >
                <div className={styles.ticketPriority} data-priority={ticket.priority} />
                <div className={styles.ticketInfo}>
                  <span className={styles.ticketTitle}>{ticket.subject}</span>
                  <span className={styles.ticketMeta}>
                    {ticket.type} • {ticket.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <h3 className={styles.widgetTitle}>Hoạt động sắp tới</h3>
            <button 
              className={styles.viewAllBtn}
              onClick={() => navigate('/admin/activities')}
            >
              Xem tất cả
            </button>
          </div>
          <div className={styles.widgetContent}>
            {upcomingActivities.map(activity => (
              <div 
                key={activity.id} 
                className={styles.activityItem}
                onClick={() => navigate(`/admin/activities/${activity.id}`)}
              >
                <div className={styles.activityDate}>
                  <span className={styles.activityDay}>
                    {new Date(activity.startDate).getDate()}
                  </span>
                  <span className={styles.activityMonth}>
                    tháng {new Date(activity.startDate).getMonth() + 1}
                  </span>
                </div>
                <div className={styles.activityInfo}>
                  <span className={styles.activityTitle}>{activity.title}</span>
                  <span className={styles.activityLocation}>{activity.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <h3 className={styles.widgetTitle}>CLB nổi bật</h3>
            <button 
              className={styles.viewAllBtn}
              onClick={() => navigate('/admin/clubs')}
            >
              Xem tất cả
            </button>
          </div>
          <div className={styles.widgetContent}>
            {featuredClubs.map(club => (
              <div 
                key={club.id} 
                className={styles.clubItem}
                onClick={() => navigate(`/admin/clubs/${club.id}`)}
              >
                <div className={styles.clubAvatar}>
                  {club.name.charAt(0)}
                </div>
                <div className={styles.clubInfo}>
                  <span className={styles.clubName}>{club.name}</span>
                  <span className={styles.clubMembers}>{club.currentMembers} thành viên</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.quickActions}>
        <h3 className={styles.quickActionsTitle}>Thao tác nhanh</h3>
        <div className={styles.quickActionsButtons}>
          <button 
            className={styles.quickActionBtn}
            onClick={() => navigate('/admin/notifications/create')}
          >
            <PlusIcon />
            <span>Tạo thông báo</span>
          </button>
          <button 
            className={styles.quickActionBtn}
            onClick={() => navigate('/admin/support')}
          >
            <PlusIcon />
            <span>Tạo ticket</span>
          </button>
          <button 
            className={styles.quickActionBtn}
            onClick={() => navigate('/admin/activities/create')}
          >
            <PlusIcon />
            <span>Tạo hoạt động</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationDashboard;
