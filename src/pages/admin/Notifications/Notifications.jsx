import { useState } from 'react';
import Layout from '../../../components/layout/Layout';
import { Card, Button, Badge } from '../../../components/ui';
import styles from './Notifications.module.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, icon: '📢', title: 'Thông báo nghỉ lễ', description: 'Trường sẽ nghỉ lễ 30/4 và 1/5. Chúc các em học sinh có kỳ nghỉ vui vẻ!', date: '28/05/2026', read: false },
    { id: 2, icon: '📅', title: 'Lịch thi học kỳ', description: 'Lịch thi học kỳ 2 năm học 2025-2026 đã được công bố. Vui lòng kiểm tra.', date: '27/05/2026', read: false },
    { id: 3, icon: '💰', title: 'Thu học phí tháng 6', description: 'Thông báo thu học phí tháng 6. Hạn đóng: 15/06/2026.', date: '26/05/2026', read: true },
    { id: 4, icon: '🏆', title: 'Kết quả thi olympic', description: 'Trường có 5 học sinh đạt giải olympic cấp thành phố. Chúc mừng các em!', date: '25/05/2026', read: true },
    { id: 5, icon: '📚', title: 'Mượn sách thư viện', description: 'Thư viện mở cửa mượn sách từ thứ 2 đến thứ 6 hàng tuần.', date: '24/05/2026', read: true },
    { id: 6, icon: '✅', title: 'Điểm danh online', description: 'Hệ thống điểm danh online đã được cập nhật. Vui lòng kiểm tra.', date: '23/05/2026', read: true },
    { id: 7, icon: '👨‍👩‍👧', title: 'Họp phụ huynh', description: 'Lịch họp phụ huynh cuối năm vào ngày 10/06/2026. Kính mời quý phụ huynh.', date: '22/05/2026', read: true },
    { id: 8, icon: '🎓', title: 'Lễ tốt nghiệp', description: 'Lễ tốt nghiệp lớp 12 sẽ diễn ra vào ngày 20/06/2026 tại hội trường.', date: '21/05/2026', read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  return (
    <Layout 
      title="Thông báo" 
      description={`${unreadCount} thông báo chưa đọc`}
      actions={
        <Button variant="primary" onClick={markAllAsRead}>
          ✓ Đánh dấu tất cả đã đọc
        </Button>
      }
    >
      <div className={styles.notifications}>
        <Card>
          <Card.Body>
            <div className={styles.notificationList}>
              {notifications.map((notification) => (
                <div 
                  key={notification.id} 
                  className={`${styles.notificationItem} ${notification.read ? styles.read : ''}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className={styles.notificationIcon}>{notification.icon}</div>
                  <div className={styles.notificationContent}>
                    <div className={styles.notificationHeader}>
                      <h4 className={styles.notificationTitle}>{notification.title}</h4>
                      {!notification.read && <Badge variant="primary" size="sm">Mới</Badge>}
                    </div>
                    <p className={styles.notificationDescription}>{notification.description}</p>
                    <span className={styles.notificationDate}>{notification.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>
      </div>
    </Layout>
  );
};

export default Notifications;
