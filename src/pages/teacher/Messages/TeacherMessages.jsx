import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge, SearchInput } from '../../../components/ui';
import { mockConversations, mockMessages } from '../../../data/mock/mockMessages';
import styles from './TeacherMessages.module.css';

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

const TeacherMessages = () => {
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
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
    const handleResize = () => setIsMobile(window.innerWidth < 768);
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
    return participantNames.includes(searchTerm.toLowerCase());
  });

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;
    const message = {
      id: `msg${Date.now()}`,
      content: newMessage,
      senderId: 'teacher001',
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      isRead: false
    };
    setMessages([...messages, message]);
    setNewMessage('');
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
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
        <h1 className={styles.title}>Tin nhắn</h1>
      </div>

      <div className={styles.chatLayout}>
        <div className={`${styles.sidebar} ${selectedConversation && isMobile ? styles.hidden : ''}`}>
          <div className={styles.sidebarHeader}>
            <SearchInput
              placeholder="Tìm kiếm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className={styles.conversationList}>
            {filteredConversations.map(conv => (
              <div
                key={conv.id}
                className={`${styles.conversationItem} ${selectedConversation?.id === conv.id ? styles.active : ''}`}
                onClick={() => setSelectedConversation(conv)}
              >
                <div className={styles.avatar}>
                  {conv.participants.find(p => p.id !== 'teacher001')?.name.charAt(0) || 'U'}
                </div>
                <div className={styles.conversationInfo}>
                  <span className={styles.conversationName}>
                    {conv.groupName || conv.participants.find(p => p.id !== 'teacher001')?.name}
                  </span>
                  <p className={styles.lastMessage}>{conv.lastMessage?.content}</p>
                </div>
                {conv.unreadCount > 0 && (
                  <span className={styles.unreadBadge}>{conv.unreadCount}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className={`${styles.chatWindow} ${selectedConversation && isMobile ? styles.show : ''}`}>
          {selectedConversation ? (
            <>
              <div className={styles.chatHeader}>
                {isMobile && (
                  <button className={styles.backBtn} onClick={() => setSelectedConversation(null)}>
                    <BackIcon />
                  </button>
                )}
                <span className={styles.chatHeaderName}>
                  {selectedConversation.groupName || selectedConversation.participants.find(p => p.id !== 'teacher001')?.name}
                </span>
              </div>

              <div className={styles.messagesContainer}>
                {messages.map(msg => (
                  <div 
                    key={msg.id}
                    className={`${styles.message} ${msg.senderId === 'teacher001' ? styles.sent : styles.received}`}
                  >
                    <div className={styles.messageBubble}>
                      <p>{msg.content}</p>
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
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                  rows={1}
                />
                <Button variant="primary" onClick={handleSendMessage} icon={<SendIcon />}>
                  Gửi
                </Button>
              </div>
            </>
          ) : (
            <div className={styles.emptyState}>
              <h3>Chọn một cuộc trò chuyện</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherMessages;
