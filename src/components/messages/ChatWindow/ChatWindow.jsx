import { useState, useRef, useEffect } from 'react';
import styles from './ChatWindow.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const PaperclipIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const MoreVerticalIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="1"/>
    <circle cx="12" cy="5" r="1"/>
    <circle cx="12" cy="19" r="1"/>
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const ChatWindow = ({
  conversation,
  messages = [],
  currentUserId,
  onSendMessage,
  onLoadMore,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getOtherParticipant = () => {
    if (conversation?.type === 'direct' && conversation.participants.length === 2) {
      return conversation.participants.find(p => p.id !== currentUserId) || conversation.participants[0];
    }
    return null;
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hôm nay';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Hôm qua';
    }
    return date.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit' });
  };

  const isOwnMessage = (message) => {
    return message.senderId === currentUserId;
  };

  const groupMessagesByDate = () => {
    const groups = [];
    let currentDate = null;

    messages.forEach((message) => {
      const messageDate = new Date(message.timestamp).toDateString();
      if (messageDate !== currentDate) {
        currentDate = messageDate;
        groups.push({ type: 'date', timestamp: message.timestamp });
      }
      groups.push({ type: 'message', ...message });
    });

    return groups;
  };

  const filteredMessages = searchTerm
    ? messages.filter(m => m.content.toLowerCase().includes(searchTerm.toLowerCase()))
    : messages;

  const displayItems = searchTerm
    ? filteredMessages.map(m => ({ type: 'message', ...m }))
    : groupMessagesByDate();

  const renderMessage = (message) => {
    if (message.type === 'system') {
      return (
        <div key={message.id || message.timestamp} className={styles.systemMessage}>
          {message.content}
        </div>
      );
    }

    if (message.type === 'date') {
      return (
        <div key={message.timestamp} className={styles.dateSeparator}>
          <span>{formatDate(message.timestamp)}</span>
        </div>
      );
    }

    const isOwn = isOwnMessage(message);

    return (
      <div
        key={message.id}
        className={`${styles.messageWrapper} ${isOwn ? styles.ownMessage : styles.otherMessage}`}
      >
        {!isOwn && (
          <div className={styles.avatar}>
            {message.senderName?.[0]?.toUpperCase() || '?'}
          </div>
        )}
        <div className={styles.messageContent}>
          {!isOwn && (
            <span className={styles.senderName}>{message.senderName}</span>
          )}
          <div className={`${styles.messageBubble} ${isOwn ? styles.ownBubble : styles.otherBubble}`}>
            <p className={styles.messageText}>{message.content}</p>
            {message.attachments && message.attachments.length > 0 && (
              <div className={styles.attachments}>
                {message.attachments.map((attachment, index) => (
                  <a key={index} href={attachment.url} className={styles.attachment} target="_blank" rel="noopener noreferrer">
                    <PaperclipIcon />
                    <span>{attachment.name}</span>
                    <DownloadIcon />
                  </a>
                ))}
              </div>
            )}
          </div>
          <span className={styles.messageTime}>{formatTime(message.timestamp)}</span>
        </div>
      </div>
    );
  };

  if (!conversation) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <h3>Chọn một cuộc trò chuyện</h3>
          <p>Chọn cuộc trò chuyện từ danh sách để bắt đầu nhắn tin</p>
        </div>
      </div>
    );
  }

  const participant = getOtherParticipant();
  const displayName = conversation.type === 'group' 
    ? conversation.groupName 
    : participant?.name || 'Người dùng';

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <div className={styles.headerAvatar}>
            {displayName[0]?.toUpperCase() || '?'}
          </div>
          <div className={styles.headerText}>
            <h3 className={styles.headerName}>{displayName}</h3>
            {conversation.type === 'direct' && participant && (
              <span className={styles.headerStatus}>{participant.role}</span>
            )}
          </div>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.headerBtn} title="Tìm kiếm">
            <SearchIcon />
          </button>
          <button className={styles.headerBtn} title="Gọi điện">
            <PhoneIcon />
          </button>
          <button className={styles.headerBtn} title="Khác">
            <MoreVerticalIcon />
          </button>
        </div>
      </div>

      <div className={styles.searchBar}>
        <SearchIcon />
        <input
          type="text"
          placeholder="Tìm kiếm trong cuộc trò chuyện..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.messagesContainer} ref={messagesContainerRef}>
        <div className={styles.messagesList}>
          {displayItems.length === 0 ? (
            <div className={styles.noMessages}>
              <p>Không có tin nhắn nào</p>
            </div>
          ) : (
            displayItems.map(renderMessage)
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
