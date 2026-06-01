import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge, SearchInput } from '../../../components/ui';
import { mockConversations, mockMessages } from '../../../data/mock/mockMessages';
import styles from './MessageCenter.module.css';

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 5V15M5 10H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 2L9 11M18 2L13 18L9 11M18 2L2 7L9 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MessageCenter = () => {
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setConversations(mockConversations);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      setMessages(mockMessages[selectedConversation.id] || []);
    }
  }, [selectedConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const filteredConversations = conversations.filter(conv => {
    const participantNames = conv.participants.map(p => p.name.toLowerCase()).join(' ');
    const groupName = conv.groupName?.toLowerCase() || '';
    return participantNames.includes(searchTerm.toLowerCase()) || groupName.includes(searchTerm.toLowerCase());
  });

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const message = {
      id: `msg${Date.now()}`,
      content: newMessage,
      senderId: 'admin001',
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      isRead: false
    };

    setMessages([...messages, message]);
    setConversations(conversations.map(conv =>
      conv.id === selectedConversation.id
        ? { ...conv, lastMessage: message, updatedAt: message.timestamp }
        : conv
    ));
    setNewMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    if (date.toDateString() === today.toDateString()) {
      return 'Hôm nay';
    }
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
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
        <h1 className={styles.title}>Trung tâm tin nhắn</h1>
        <p className={styles.subtitle}>Quản lý tin nhắn và cuộc hội thoại</p>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span>Quản trị</span>
        <span className={styles.separator}>/</span>
        <span>Tin nhắn</span>
      </div>

      <div className={styles.chatLayout}>
        <div className={`${styles.sidebar} ${selectedConversation && isMobile ? styles.hidden : ''}`}>
          <div className={styles.sidebarHeader}>
            <SearchInput
              placeholder="Tìm kiếm cuộc trò chuyện..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button 
              variant="primary" 
              size="sm"
              onClick={() => setShowNewModal(true)}
              icon={<PlusIcon />}
            >
              Mới
            </Button>
          </div>

          <div className={styles.conversationList}>
            {filteredConversations.map(conv => (
              <div
                key={conv.id}
                className={`${styles.conversationItem} ${selectedConversation?.id === conv.id ? styles.active : ''}`}
                onClick={() => setSelectedConversation(conv)}
              >
                <div className={styles.avatar}>
                  {conv.isGroup ? (
                    <div className={styles.groupAvatar}>
                      {conv.participants.slice(0, 2).map((p, i) => (
                        <span key={i} className={styles.groupAvatarInitial}>
                          {p.name.charAt(0)}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className={styles.userAvatar}>
                      {conv.participants.find(p => p.id !== 'admin001')?.name.charAt(0) || 'U'}
                    </div>
                  )}
                  <span className={`${styles.onlineDot} ${Math.random() > 0.5 ? styles.online : ''}`} />
                </div>
                <div className={styles.conversationInfo}>
                  <div className={styles.conversationHeader}>
                    <span className={styles.conversationName}>
                      {conv.groupName || conv.participants.find(p => p.id !== 'admin001')?.name || 'Người dùng'}
                    </span>
                    <span className={styles.conversationTime}>{formatDate(conv.lastMessage?.timestamp)}</span>
                  </div>
                  <p className={styles.lastMessage}>{conv.lastMessage?.content}</p>
                </div>
                {conv.unreadCount > 0 && (
                  <span className={styles.unreadBadge}>{conv.unreadCount}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className={`${styles.chatWindow} ${selectedConversation && isMobile ? styles.show : ''} ${!selectedConversation && !isMobile ? styles.empty : ''}`}>
          {selectedConversation ? (
            <>
              <div className={styles.chatHeader}>
                {isMobile && (
                  <button className={styles.backBtn} onClick={() => setSelectedConversation(null)}>
                    <BackIcon />
                  </button>
                )}
                <div className={styles.chatHeaderInfo}>
                  <span className={styles.chatHeaderName}>
                    {selectedConversation.groupName || selectedConversation.participants.find(p => p.id !== 'admin001')?.name}
                  </span>
                  <span className={styles.chatHeaderStatus}>
                    {selectedConversation.participants.length} thành viên
                  </span>
                </div>
              </div>

              <div className={styles.messagesContainer}>
                {messages.map(msg => (
                  <div 
                    key={msg.id}
                    className={`${styles.message} ${msg.senderId === 'admin001' ? styles.sent : styles.received}`}
                  >
                    <div className={styles.messageBubble}>
                      <p className={styles.messageContent}>{msg.content}</p>
                      <span className={styles.messageTime}>{formatTime(msg.timestamp)}</span>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className={styles.composer}>
                <textarea
                  className={styles.composerInput}
                  placeholder="Nhập tin nhắn..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  rows={1}
                />
                <Button 
                  variant="primary" 
                  onClick={handleSendMessage}
                  icon={<SendIcon />}
                  disabled={!newMessage.trim()}
                >
                  Gửi
                </Button>
              </div>
            </>
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>
                <SearchIcon />
              </div>
              <h3>Chọn một cuộc trò chuyện</h3>
              <p>Chọn cuộc trò chuyện từ danh sách hoặc bắt đầu cuộc trò chuyện mới</p>
            </div>
          )}
        </div>
      </div>

      {showNewModal && (
        <div className={styles.modalOverlay} onClick={() => setShowNewModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>Cuộc trò chuyện mới</h2>
            <p className={styles.modalSubtitle}>Chọn người nhận hoặc tạo nhóm mới</p>
            <div className={styles.modalActions}>
              <Button variant="secondary" fullWidth onClick={() => setShowNewModal(false)}>
                Chọn giáo viên
              </Button>
              <Button variant="secondary" fullWidth onClick={() => setShowNewModal(false)}>
                Chọn học sinh
              </Button>
              <Button variant="primary" fullWidth onClick={() => setShowNewModal(false)}>
                Tạo nhóm mới
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageCenter;
