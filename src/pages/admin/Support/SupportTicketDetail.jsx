import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Badge, Textarea } from '../../../components/ui';
import { mockTickets } from '../../../data/mock/mockTickets';
import styles from './SupportTicketDetail.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3 15C3 12.2386 5.68629 10 9 10C12.3137 10 15 12.2386 15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 2L9 9M16 2L11 16L9 9M16 2L2 7L9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SupportTicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockTickets.find(t => t.id === id);
      setTicket(found);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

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

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    const comment = {
      id: `c${Date.now()}`,
      author: 'admin001',
      content: newComment,
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };
    setTicket({ ...ticket, comments: [...ticket.comments, comment] });
    setNewComment('');
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h2>Không tìm thấy ticket</h2>
          <Button onClick={() => navigate('/admin/support')}>
            Quay lại danh sách
          </Button>
        </div>
      </div>
    );
  }

  const statusBadge = getStatusBadge(ticket.status);
  const priorityBadge = getPriorityBadge(ticket.priority);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button 
          variant="ghost"
          onClick={() => navigate('/admin/support')}
          icon={<ArrowLeftIcon />}
        >
          Quay lại
        </Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span onClick={() => navigate('/admin/support')}>Hỗ trợ</span>
        <span className={styles.separator}>/</span>
        <span>Chi tiết</span>
      </div>

      <div className={styles.content}>
        <div className={styles.mainContent}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.titleRow}>
                <h1 className={styles.title}>{ticket.subject}</h1>
                <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
              </div>
              <div className={styles.meta}>
                <span className={styles.metaItem}>
                  <strong>ID:</strong> {ticket.id}
                </span>
                <span className={styles.metaItem}>
                  <strong>Loại:</strong> {ticket.type}
                </span>
                <span className={styles.metaItem}>
                  <strong>Ưu tiên:</strong> <Badge color={priorityBadge.color}>{priorityBadge.label}</Badge>
                </span>
                <span className={styles.metaItem}>
                  <strong>Ngày tạo:</strong> {ticket.createdAt}
                </span>
              </div>
            </div>

            <div className={styles.description}>
              <h3 className={styles.sectionTitle}>Mô tả</h3>
              <p className={styles.descriptionText}>{ticket.description}</p>
            </div>
          </div>

          <div className={styles.card}>
            <h3 className={styles.sectionTitle}>Bình luận ({ticket.comments.length})</h3>
            <div className={styles.comments}>
              {ticket.comments.length > 0 ? (
                ticket.comments.map(comment => (
                  <div key={comment.id} className={styles.comment}>
                    <div className={styles.commentHeader}>
                      <div className={styles.commentAuthor}>
                        <UserIcon />
                        <span>{comment.author}</span>
                      </div>
                      <span className={styles.commentTime}>{comment.timestamp}</span>
                    </div>
                    <p className={styles.commentContent}>{comment.content}</p>
                  </div>
                ))
              ) : (
                <p className={styles.noComments}>Chưa có bình luận nào</p>
              )}
            </div>

            <div className={styles.addComment}>
              <Textarea
                placeholder="Nhập bình luận..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
              />
              <Button 
                variant="primary"
                onClick={handleAddComment}
                icon={<SendIcon />}
                disabled={!newComment.trim()}
              >
                Gửi bình luận
              </Button>
            </div>
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.sideCard}>
            <h3 className={styles.sideTitle}>Thông tin người tạo</h3>
            <div className={styles.creatorInfo}>
              <div className={styles.creatorAvatar}>
                <UserIcon />
              </div>
              <div className={styles.creatorDetails}>
                <span className={styles.creatorName}>{ticket.createdBy.name}</span>
                <span className={styles.creatorRole}>{ticket.createdBy.role}</span>
              </div>
            </div>
          </div>

          <div className={styles.sideCard}>
            <h3 className={styles.sideTitle}>Người được giao</h3>
            {ticket.assignedTo ? (
              <div className={styles.creatorInfo}>
                <div className={styles.creatorAvatar}>
                  <UserIcon />
                </div>
                <div className={styles.creatorDetails}>
                  <span className={styles.creatorName}>{ticket.assignedTo.name}</span>
                  <span className={styles.creatorRole}>{ticket.assignedTo.role}</span>
                </div>
              </div>
            ) : (
              <Button variant="secondary" fullWidth>
                Giao ticket
              </Button>
            )}
          </div>

          <div className={styles.sideCard}>
            <h3 className={styles.sideTitle}>Cập nhật trạng thái</h3>
            <select className={styles.statusSelect} defaultValue={ticket.status}>
              <option value="new">Mới</option>
              <option value="assigned">Đã giao</option>
              <option value="in_progress">Đang xử lý</option>
              <option value="resolved">Đã giải quyết</option>
              <option value="closed">Đã đóng</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportTicketDetail;
