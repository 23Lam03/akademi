import { useState } from 'react';
import styles from './TicketDetail.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const XIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

const PaperclipIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
  </svg>
);

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const TagIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
    <line x1="7" y1="7" x2="7.01" y2="7"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const TicketDetail = ({
  ticket,
  onRespond,
  onUpdateStatus,
  onClose,
}) => {
  const [replyText, setReplyText] = useState('');

  if (!ticket) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <p>Chọn một phiếu hỗ trợ để xem chi tiết</p>
        </div>
      </div>
    );
  }

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'low': return styles.priorityLow;
      case 'medium': return styles.priorityMedium;
      case 'high': return styles.priorityHigh;
      case 'urgent': return styles.priorityUrgent;
      default: return '';
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'low': return 'Thấp';
      case 'medium': return 'Trung bình';
      case 'high': return 'Cao';
      case 'urgent': return 'Khẩn cấp';
      default: return priority;
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'new': return styles.statusNew;
      case 'assigned': return styles.statusAssigned;
      case 'in_progress': return styles.statusInProgress;
      case 'resolved': return styles.statusResolved;
      case 'closed': return styles.statusClosed;
      default: return '';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'new': return 'Mới';
      case 'assigned': return 'Đã giao';
      case 'in_progress': return 'Đang xử lý';
      case 'resolved': return 'Đã giải quyết';
      case 'closed': return 'Đã đóng';
      default: return status;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'technical': return 'Kỹ thuật';
      case 'academic': return 'Học thuật';
      case 'facility': return 'Cơ sở vật chất';
      case 'financial': return 'Tài chính';
      case 'other': return 'Khác';
      default: return type;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleSendReply = () => {
    if (replyText.trim()) {
      onRespond?.({
        ticketId: ticket.id,
        message: replyText.trim(),
      });
      setReplyText('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendReply();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onClose}>
          <ArrowLeftIcon />
        </button>
        <div className={styles.headerContent}>
          <div className={styles.headerTop}>
            <h2 className={styles.ticketCode}>{ticket.ticketCode}</h2>
            <span className={`${styles.statusBadge} ${getStatusBadgeClass(ticket.status)}`}>
              {getStatusLabel(ticket.status)}
            </span>
            <span className={`${styles.priorityBadge} ${getPriorityBadgeClass(ticket.priority)}`}>
              {getPriorityLabel(ticket.priority)}
            </span>
          </div>
          <h3 className={styles.title}>{ticket.title}</h3>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <UserIcon />
            <span className={styles.infoLabel}>Người gửi:</span>
            <span className={styles.infoValue}>{ticket.requesterName}</span>
            <span className={styles.infoRole}>({ticket.requesterRole})</span>
          </div>
          <div className={styles.infoItem}>
            <TagIcon />
            <span className={styles.infoLabel}>Loại:</span>
            <span className={styles.infoValue}>{getTypeLabel(ticket.type)}</span>
          </div>
          <div className={styles.infoItem}>
            <CalendarIcon />
            <span className={styles.infoLabel}>Ngày tạo:</span>
            <span className={styles.infoValue}>{formatDate(ticket.createdAt)}</span>
          </div>
          {ticket.assigneeName && (
            <div className={styles.infoItem}>
              <UserIcon />
              <span className={styles.infoLabel}>Người xử lý:</span>
              <span className={styles.infoValue}>{ticket.assigneeName}</span>
            </div>
          )}
          {ticket.resolvedAt && (
            <div className={styles.infoItem}>
              <ClockIcon />
              <span className={styles.infoLabel}>Ngày giải quyết:</span>
              <span className={styles.infoValue}>{formatDate(ticket.resolvedAt)}</span>
            </div>
          )}
        </div>

        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Mô tả</h4>
          <p className={styles.description}>{ticket.description}</p>
        </div>

        {ticket.responses && ticket.responses.length > 0 && (
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Phản hồi ({ticket.responses.length})</h4>
            <div className={styles.responses}>
              {ticket.responses.map((response) => (
                <div key={response.id} className={styles.responseItem}>
                  <div className={styles.responseHeader}>
                    <div className={styles.responseAvatar}>
                      {response.userName[0]?.toUpperCase() || '?'}
                    </div>
                    <div className={styles.responseInfo}>
                      <span className={styles.responseName}>{response.userName}</span>
                      <span className={styles.responseRole}>({response.userRole})</span>
                    </div>
                    <span className={styles.responseTime}>{formatDate(response.timestamp)}</span>
                  </div>
                  <div className={styles.responseContent}>
                    <p>{response.message}</p>
                    {response.attachments && response.attachments.length > 0 && (
                      <div className={styles.responseAttachments}>
                        {response.attachments.map((attachment, index) => (
                          <a key={index} href={attachment.url} className={styles.responseAttachment} target="_blank" rel="noopener noreferrer">
                            <PaperclipIcon />
                            <span>{attachment.name}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className={styles.replySection}>
          <h4 className={styles.sectionTitle}>Phản hồi mới</h4>
          <div className={styles.replyBox}>
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Nhập phản hồi của bạn..."
              className={styles.replyInput}
              rows={4}
            />
            <div className={styles.replyActions}>
              <button
                type="button"
                className={styles.attachBtn}
                title="Đính kèm tệp"
              >
                <PaperclipIcon />
              </button>
              <button
                type="button"
                onClick={handleSendReply}
                disabled={!replyText.trim()}
                className={styles.sendBtn}
              >
                <SendIcon />
                <span>Gửi phản hồi</span>
              </button>
            </div>
          </div>
        </div>

        <div className={styles.statusActions}>
          <h4 className={styles.sectionTitle}>Cập nhật trạng thái</h4>
          <div className={styles.statusButtons}>
            {ticket.status !== 'in_progress' && (
              <button
                className={`${styles.statusBtn} ${styles.statusBtnInProgress}`}
                onClick={() => onUpdateStatus?.(ticket.id, 'in_progress')}
              >
                Đang xử lý
              </button>
            )}
            {ticket.status !== 'resolved' && (
              <button
                className={`${styles.statusBtn} ${styles.statusBtnResolved}`}
                onClick={() => onUpdateStatus?.(ticket.id, 'resolved')}
              >
                Đã giải quyết
              </button>
            )}
            {ticket.status !== 'closed' && (
              <button
                className={`${styles.statusBtn} ${styles.statusBtnClosed}`}
                onClick={() => onUpdateStatus?.(ticket.id, 'closed')}
              >
                Đóng phiếu
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
