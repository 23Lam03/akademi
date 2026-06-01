import { useState, useMemo } from 'react';
import styles from './ChatSidebar.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const MessageIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

const ChatSidebar = ({
  conversations = [],
  activeId,
  onSelect,
  currentUserId,
  currentUserRole,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const getOtherParticipant = (conversation) => {
    if (conversation.type === 'direct' && conversation.participants.length === 2) {
      return conversation.participants.find(p => p.id !== currentUserId) || conversation.participants[0];
    }
    return null;
  };

  const sortedConversations = useMemo(() => {
    let filtered = conversations;
    
    if (searchTerm) {
      filtered = conversations.filter(conv => {
        if (conv.type === 'group') {
          return conv.groupName?.toLowerCase().includes(searchTerm.toLowerCase());
        }
        const other = getOtherParticipant(conv);
        return other?.name?.toLowerCase().includes(searchTerm.toLowerCase());
      });
    }

    return [...filtered].sort((a, b) => 
      new Date(b.lastMessageTime) - new Date(a.lastMessageTime)
    );
  }, [conversations, searchTerm, currentUserId]);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return 'Hôm qua';
    } else if (diffDays < 7) {
      return date.toLocaleDateString('vi-VN', { weekday: 'short' });
    }
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'teacher':
        return styles.roleTeacher;
      case 'admin':
        return styles.roleAdmin;
      case 'principal':
        return styles.rolePrincipal;
      default:
        return styles.roleStudent;
    }
  };

  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    return parts.length > 1 ? parts[parts.length - 1][0] : name[0];
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Tin nhắn</h3>
        <div className={styles.searchWrapper}>
          <SearchIcon />
          <input
            type="text"
            placeholder="Tìm kiếm cuộc trò chuyện..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.conversationList}>
        {sortedConversations.length === 0 ? (
          <div className={styles.emptyState}>
            <MessageIcon />
            <p>Không có cuộc trò chuyện nào</p>
          </div>
        ) : (
          sortedConversations.map((conversation) => {
            const otherParticipant = getOtherParticipant(conversation);
            const displayName = conversation.type === 'group' 
              ? conversation.groupName 
              : otherParticipant?.name || 'Người dùng';
            const displayRole = otherParticipant?.role;
            const isActive = activeId === conversation.id;

            return (
              <div
                key={conversation.id}
                className={`${styles.conversationItem} ${isActive ? styles.active : ''}`}
                onClick={() => onSelect?.(conversation)}
              >
                <div className={styles.avatar}>
                  {displayName[0]?.toUpperCase() || '?'}
                  {conversation.type === 'group' && (
                    <div className={styles.groupBadge}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                      </svg>
                    </div>
                  )}
                </div>
                <div className={styles.conversationContent}>
                  <div className={styles.conversationHeader}>
                    <span className={styles.conversationName}>{displayName}</span>
                    <span className={styles.conversationTime}>
                      {formatTime(conversation.lastMessageTime)}
                    </span>
                  </div>
                  <div className={styles.conversationPreview}>
                    <span className={styles.lastMessage}>{conversation.lastMessage}</span>
                    {conversation.unreadCount > 0 && (
                      <span className={styles.unreadBadge}>
                        {conversation.unreadCount > 99 ? '99+' : conversation.unreadCount}
                      </span>
                    )}
                  </div>
                  {displayRole && (
                    <span className={`${styles.roleBadge} ${getRoleBadge(displayRole)}`}>
                      {displayRole === 'teacher' ? 'GV' : displayRole === 'admin' ? 'Admin' : 'HS'}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ChatSidebar;
