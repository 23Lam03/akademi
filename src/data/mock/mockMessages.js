// mockMessages.js - Tin nhắn và cuộc trò chuyện
// Messages: id, conversationId, senderId, senderName, senderRole, content, timestamp, read, attachments, type
// Conversations: id, participants, lastMessage, lastMessageTime, unreadCount, type, groupName, createdAt

export const mockConversations = [
  {
    id: 'conv001',
    participants: [
      { id: 'hs001', name: 'Nguyễn Văn Minh', role: 'student', avatar: null },
      { id: 'gv001', name: 'Nguyễn Thị Mai', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Em đã hiểu bài rồi ạ. Em cảm ơn thầy cô.',
    lastMessageTime: '2025-11-15T14:30:00Z',
    unreadCount: 1,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv002',
    participants: [
      { id: 'hs002', name: 'Trần Thị Lan', role: 'student', avatar: null },
      { id: 'gv005', name: 'Hoàng Thị Lan', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Cô đã chấm bài tập về nhà của em.',
    lastMessageTime: '2025-11-15T13:45:00Z',
    unreadCount: 2,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv003',
    participants: [
      { id: 'hs003', name: 'Lê Hoàng Nam', role: 'student', avatar: null },
      { id: 'gv002', name: 'Trần Văn Hùng', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Thầy sẽ giải thích lại vào buổi học sau.',
    lastMessageTime: '2025-11-15T11:20:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv004',
    participants: [
      { id: 'admin001', name: 'Nguyễn Văn Hiệu', role: 'admin', avatar: null },
      { id: 'hs001', name: 'Nguyễn Văn Minh', role: 'student', avatar: null },
      { id: 'hs002', name: 'Trần Thị Lan', role: 'student', avatar: null },
      { id: 'hs003', name: 'Lê Hoàng Nam', role: 'student', avatar: null },
    ],
    lastMessage: 'Nhà trường thông báo lịch thi giữa kỳ.',
    lastMessageTime: '2025-11-14T16:00:00Z',
    unreadCount: 5,
    type: 'group',
    groupName: 'Lớp 10A1',
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv005',
    participants: [
      { id: 'gv008', name: 'Bùi Công Tâm', role: 'teacher', avatar: null },
      { id: 'hs001', name: 'Nguyễn Văn Minh', role: 'student', avatar: null },
    ],
    lastMessage: 'Em đã đăng ký thi Olympic tiếng Anh.',
    lastMessageTime: '2025-11-14T10:30:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-10-15T10:00:00Z',
  },
  {
    id: 'conv006',
    participants: [
      { id: 'hs061', name: 'Nguyễn Văn Minh Quân', role: 'student', avatar: null },
      { id: 'gv001', name: 'Nguyễn Thị Mai', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Thầy ơi, em không hiểu bài toán tích phân.',
    lastMessageTime: '2025-11-13T15:45:00Z',
    unreadCount: 1,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv007',
    participants: [
      { id: 'hs062', name: 'Trần Thị Kim Anh', role: 'student', avatar: null },
      { id: 'gv005', name: 'Hoàng Thị Lan', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Em cảm ơn cô. Em sẽ cố gắng viết tốt hơn.',
    lastMessageTime: '2025-11-13T09:30:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv008',
    participants: [
      { id: 'gv011', name: 'Lê Thị Chi', role: 'teacher', avatar: null },
      { id: 'hs031', name: 'Nguyễn Hoàng Long', role: 'student', avatar: null },
    ],
    lastMessage: 'Thầy ơi, bài thí nghiệm Vật lý có cần chuẩn bị gì không?',
    lastMessageTime: '2025-11-12T14:20:00Z',
    unreadCount: 1,
    type: 'direct',
    groupName: null,
    createdAt: '2025-10-01T10:00:00Z',
  },
  {
    id: 'conv009',
    participants: [
      { id: 'admin002', name: 'Trần Thị Lan', role: 'admin', avatar: null },
      { id: 'hs001', name: 'Nguyễn Văn Minh', role: 'student', avatar: null },
    ],
    lastMessage: 'Em vui lòng đóng học phí còn thiếu.',
    lastMessageTime: '2025-11-11T11:00:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-15T10:00:00Z',
  },
  {
    id: 'conv010',
    participants: [
      { id: 'gv014', name: 'Phạm Văn Dũng', role: 'teacher', avatar: null },
      { id: 'hs001', name: 'Nguyễn Văn Minh', role: 'student', avatar: null },
    ],
    lastMessage: 'Bài thực hành Hóa rất tốt, em làm tốt lắm.',
    lastMessageTime: '2025-11-10T16:45:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv011',
    participants: [
      { id: 'hs004', name: 'Phạm Thu Hà', role: 'student', avatar: null },
      { id: 'gv003', name: 'Lê Thu Hương', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Em đã nộp bài tập tuần 8 rồi ạ.',
    lastMessageTime: '2025-11-09T10:15:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv012',
    participants: [
      { id: 'hs005', name: 'Hoàng Đức Anh', role: 'student', avatar: null },
      { id: 'gv004', name: 'Phạm Đình Khoa', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Thầy ơi, em muốn hỏi về bài ôn tập.',
    lastMessageTime: '2025-11-08T13:30:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv013',
    participants: [
      { id: 'admin001', name: 'Nguyễn Văn Hiệu', role: 'admin', avatar: null },
      { id: 'gv001', name: 'Nguyễn Thị Mai', role: 'teacher', avatar: null },
      { id: 'gv002', name: 'Trần Văn Hùng', role: 'teacher', avatar: null },
      { id: 'gv005', name: 'Hoàng Thị Lan', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Họp tổ ngày 20/11/2025, 14h00 tại Hội trường.',
    lastMessageTime: '2025-11-08T09:00:00Z',
    unreadCount: 3,
    type: 'group',
    groupName: 'Tổ Toán - Văn',
    createdAt: '2025-09-05T10:00:00Z',
  },
  {
    id: 'conv014',
    participants: [
      { id: 'gv028', name: 'Nguyễn Văn Hùng', role: 'teacher', avatar: null },
      { id: 'hs001', name: 'Nguyễn Văn Minh', role: 'student', avatar: null },
      { id: 'hs002', name: 'Trần Thị Lan', role: 'student', avatar: null },
    ],
    lastMessage: 'Đăng ký tham gia bóng đá đại hội TDTT.',
    lastMessageTime: '2025-11-07T15:20:00Z',
    unreadCount: 2,
    type: 'group',
    groupName: 'Đội bóng đá 10A1',
    createdAt: '2025-10-01T10:00:00Z',
  },
  {
    id: 'conv015',
    participants: [
      { id: 'hs063', name: 'Lê Đức Thịnh', role: 'student', avatar: null },
      { id: 'gv001', name: 'Nguyễn Thị Mai', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Em đã xem lại bài và hiểu rồi. Em cảm ơn thầy.',
    lastMessageTime: '2025-11-06T17:30:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv016',
    participants: [
      { id: 'hs064', name: 'Phạm Thị Ngọc Hân', role: 'student', avatar: null },
      { id: 'gv005', name: 'Hoàng Thị Lan', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Cô sẽ gửi tài liệu tham khảo cho em.',
    lastMessageTime: '2025-11-05T14:00:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv017',
    participants: [
      { id: 'gv026', name: 'Phạm Hồng Sơn', role: 'teacher', avatar: null },
      { id: 'hs001', name: 'Nguyễn Văn Minh', role: 'student', avatar: null },
    ],
    lastMessage: 'LMS đã cập nhật bài giảng mới.',
    lastMessageTime: '2025-11-04T11:15:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-10T10:00:00Z',
  },
  {
    id: 'conv018',
    participants: [
      { id: 'hs065', name: 'Hoàng Văn Nam', role: 'student', avatar: null },
      { id: 'gv011', name: 'Lê Thị Chi', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Em cần hỗ trợ thêm về phần cơ học.',
    lastMessageTime: '2025-11-03T16:45:00Z',
    unreadCount: 1,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv019',
    participants: [
      { id: 'admin003', name: 'Vũ Minh Trung', role: 'admin', avatar: null },
      { id: 'gv001', name: 'Nguyễn Thị Mai', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Phòng học đã được sửa chữa xong.',
    lastMessageTime: '2025-11-02T10:30:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-10-20T10:00:00Z',
  },
  {
    id: 'conv020',
    participants: [
      { id: 'hs032', name: 'Trần Thị Hạnh', role: 'student', avatar: null },
      { id: 'gv001', name: 'Nguyễn Thị Mai', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Em đã ôn tập kỹ cho bài kiểm tra sắp tới.',
    lastMessageTime: '2025-11-01T09:00:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
  {
    id: 'conv021',
    participants: [
      { id: 'gv030', name: 'Bùi Minh Châu', role: 'teacher', avatar: null },
      { id: 'hs002', name: 'Trần Thị Lan', role: 'student', avatar: null },
      { id: 'hs022', name: 'Phan Thị Ngọc Trâm', role: 'student', avatar: null },
    ],
    lastMessage: 'Mọi người chuẩn bị đồ dùng cho buổi thực hành âm nhạc.',
    lastMessageTime: '2025-10-31T14:00:00Z',
    unreadCount: 3,
    type: 'group',
    groupName: 'Câu lạc bộ Âm nhạc',
    createdAt: '2025-10-01T10:00:00Z',
  },
  {
    id: 'conv022',
    participants: [
      { id: 'hs011', name: 'Nguyễn Thị Phương Linh', role: 'student', avatar: null },
      { id: 'gv002', name: 'Trần Văn Hùng', role: 'teacher', avatar: null },
    ],
    lastMessage: 'Em sẽ làm bài tập thêm về nhà.',
    lastMessageTime: '2025-10-30T15:30:00Z',
    unreadCount: 0,
    type: 'direct',
    groupName: null,
    createdAt: '2025-09-01T10:00:00Z',
  },
];

export const mockMessages = [
  // Conversation 1
  { id: 'msg001', conversationId: 'conv001', senderId: 'hs001', senderName: 'Nguyễn Văn Minh', senderRole: 'student', content: 'Thầy ơi, em không hiểu bài tích phân từng phần.', timestamp: '2025-11-15T14:00:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg002', conversationId: 'conv001', senderId: 'gv001', senderName: 'Nguyễn Thị Mai', senderRole: 'teacher', content: 'Em xem lại công thức tích phân từng phần: ∫u dv = uv - ∫v du. Thầy sẽ giải thích chi tiết hơn ở lớp nhé.', timestamp: '2025-11-15T14:15:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg003', conversationId: 'conv001', senderId: 'hs001', senderName: 'Nguyễn Văn Minh', senderRole: 'student', content: 'Em đã hiểu bài rồi ạ. Em cảm ơn thầy cô.', timestamp: '2025-11-15T14:30:00Z', read: false, attachments: [], type: 'text' },

  // Conversation 2
  { id: 'msg004', conversationId: 'conv002', senderId: 'gv005', senderName: 'Hoàng Thị Lan', senderRole: 'teacher', content: 'Lan ơi, cô đã chấm bài tập về nhà tuần 8 của em. Em làm tốt lắm!', timestamp: '2025-11-15T13:00:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg005', conversationId: 'conv002', senderId: 'hs002', senderName: 'Trần Thị Lan', senderRole: 'student', content: 'Dạ, em cảm ơn cô. Cô ơi, bài văn em viết có cần bổ sung gì không ạ?', timestamp: '2025-11-15T13:30:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg006', conversationId: 'conv002', senderId: 'gv005', senderName: 'Hoàng Thị Lan', senderRole: 'teacher', content: 'Cô đã chấm bài tập về nhà của em.', timestamp: '2025-11-15T13:45:00Z', read: false, attachments: [], type: 'text' },

  // Conversation 3
  { id: 'msg007', conversationId: 'conv003', senderId: 'hs003', senderName: 'Lê Hoàng Nam', senderRole: 'student', content: 'Thầy ơi, bài toán xác suất em chưa rõ lắm.', timestamp: '2025-11-15T10:45:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg008', conversationId: 'conv003', senderId: 'gv002', senderName: 'Trần Văn Hùng', senderRole: 'teacher', content: 'Em có thể cho thầy xem bài làm để thầy chỉ ra chỗ sai được không?', timestamp: '2025-11-15T11:00:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg009', conversationId: 'conv003', senderId: 'hs003', senderName: 'Lê Hoàng Nam', senderRole: 'student', content: 'Em đã gửi qua LMS rồi ạ.', timestamp: '2025-11-15T11:10:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg010', conversationId: 'conv003', senderId: 'gv002', senderName: 'Trần Văn Hùng', senderRole: 'teacher', content: 'Thầy sẽ giải thích lại vào buổi học sau.', timestamp: '2025-11-15T11:20:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 4 - Group
  { id: 'msg011', conversationId: 'conv004', senderId: 'admin001', senderName: 'Nguyễn Văn Hiệu', senderRole: 'admin', content: 'Chào các em! Thầy Hiệu thông báo lịch thi giữa kỳ sắp tới.', timestamp: '2025-11-14T16:00:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg012', conversationId: 'conv004', senderId: 'hs001', senderName: 'Nguyễn Văn Minh', senderRole: 'student', content: 'Dạ thưa thầy, thi vào ngày nào ạ?', timestamp: '2025-11-14T16:10:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg013', conversationId: 'conv004', senderId: 'admin001', senderName: 'Nguyễn Văn Hiệu', senderRole: 'admin', content: 'Nhà trường thông báo lịch thi giữa kỳ.', timestamp: '2025-11-14T16:00:00Z', read: false, attachments: [{ name: 'Lich_thi_giua_ky.pdf', url: '/files/lich_thi_giua_ky.pdf' }], type: 'file' },

  // Conversation 5
  { id: 'msg014', conversationId: 'conv005', senderId: 'hs001', senderName: 'Nguyễn Văn Minh', senderRole: 'student', content: 'Thưa thầy, em muốn đăng ký thi Olympic tiếng Anh cấp trường.', timestamp: '2025-11-14T10:00:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg015', conversationId: 'conv005', senderId: 'gv008', senderName: 'Bùi Công Tâm', senderRole: 'teacher', content: 'Em đã đăng ký thành công. Thầy gửi em tài liệu ôn tập.', timestamp: '2025-11-14T10:15:00Z', read: true, attachments: [{ name: 'Tai_lieu_on_Olympic.pdf', url: '/files/tai_lieu_olympic.pdf' }], type: 'file' },
  { id: 'msg016', conversationId: 'conv005', senderId: 'hs001', senderName: 'Nguyễn Văn Minh', senderRole: 'student', content: 'Em đã đăng ký thi Olympic tiếng Anh.', timestamp: '2025-11-14T10:30:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 6
  { id: 'msg017', conversationId: 'conv006', senderId: 'hs061', senderName: 'Nguyễn Văn Minh Quân', senderRole: 'student', content: 'Thầy ơi, em không hiểu bài toán tích phân.', timestamp: '2025-11-13T15:30:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg018', conversationId: 'conv006', senderId: 'gv001', senderName: 'Nguyễn Thị Mai', senderRole: 'teacher', content: 'Em xem video bài giảng trên LMS nhé. Thầy đã upload bài giảng chi tiết.', timestamp: '2025-11-13T15:40:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg019', conversationId: 'conv006', senderId: 'hs061', senderName: 'Nguyễn Văn Minh Quân', senderRole: 'student', content: 'Thầy ơi, em không hiểu bài toán tích phân.', timestamp: '2025-11-13T15:45:00Z', read: false, attachments: [], type: 'text' },

  // Conversation 7
  { id: 'msg020', conversationId: 'conv007', senderId: 'hs062', senderName: 'Trần Thị Kim Anh', senderRole: 'student', content: 'Cô ơi, cô giao bài văn quá khó. Em không biết viết sao.', timestamp: '2025-11-13T09:00:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg021', conversationId: 'conv007', senderId: 'gv005', senderName: 'Hoàng Thị Lan', senderRole: 'teacher', content: 'Em đọc lại văn bản cô đã gửi, rồi viết theo cảm nhận của mình nhé. Cô tin em làm được.', timestamp: '2025-11-13T09:15:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg022', conversationId: 'conv007', senderId: 'hs062', senderName: 'Trần Thị Kim Anh', senderRole: 'student', content: 'Em cảm ơn cô. Em sẽ cố gắng viết tốt hơn.', timestamp: '2025-11-13T09:30:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 8
  { id: 'msg023', conversationId: 'conv008', senderId: 'hs031', senderName: 'Nguyễn Hoàng Long', senderRole: 'student', content: 'Thầy ơi, bài thí nghiệm Vật lý có cần chuẩn bị gì không?', timestamp: '2025-11-12T14:00:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg024', conversationId: 'conv008', senderId: 'gv011', senderName: 'Lê Thị Chi', senderRole: 'teacher', content: 'Em mang theo đầy đủ dụng cụ thí nghiệm và đọc trước bài thực hành nhé.', timestamp: '2025-11-12T14:15:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg025', conversationId: 'conv008', senderId: 'hs031', senderName: 'Nguyễn Hoàng Long', senderRole: 'student', content: 'Thầy ơi, bài thí nghiệm Vật lý có cần chuẩn bị gì không?', timestamp: '2025-11-12T14:20:00Z', read: false, attachments: [], type: 'text' },

  // Conversation 9
  { id: 'msg026', conversationId: 'conv009', senderId: 'hs001', senderName: 'Nguyễn Văn Minh', senderRole: 'student', content: 'Dạ, con muốn hỏi về việc đóng học phí. Con đóng thiếu 500.000 đồng có sao không?', timestamp: '2025-11-11T10:30:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg027', conversationId: 'conv009', senderId: 'admin002', senderName: 'Trần Thị Lan', senderRole: 'admin', content: 'Em vui lòng đóng học phí còn thiếu.', timestamp: '2025-11-11T11:00:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 10
  { id: 'msg028', conversationId: 'conv010', senderId: 'hs001', senderName: 'Nguyễn Văn Minh', senderRole: 'student', content: 'Thưa thầy, em đã làm xong bài thực hành Hóa.', timestamp: '2025-11-10T16:30:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg029', conversationId: 'conv010', senderId: 'gv014', senderName: 'Phạm Văn Dũng', senderRole: 'teacher', content: 'Bài thực hành Hóa rất tốt, em làm tốt lắm.', timestamp: '2025-11-10T16:45:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 11
  { id: 'msg030', conversationId: 'conv011', senderId: 'hs004', senderName: 'Phạm Thu Hà', senderRole: 'student', content: 'Em đã nộp bài tập tuần 8 rồi ạ.', timestamp: '2025-11-09T10:00:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg031', conversationId: 'conv011', senderId: 'gv003', senderName: 'Lê Thu Hương', senderRole: 'teacher', content: 'Cô đã nhận được. Cô sẽ chấm và thông báo kết quả sớm nhất.', timestamp: '2025-11-09T10:15:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 12
  { id: 'msg032', conversationId: 'conv012', senderId: 'hs005', senderName: 'Hoàng Đức Anh', senderRole: 'student', content: 'Thầy ơi, em muốn hỏi về bài ôn tập.', timestamp: '2025-11-08T13:30:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 13 - Group
  { id: 'msg033', conversationId: 'conv013', senderId: 'admin001', senderName: 'Nguyễn Văn Hiệu', senderRole: 'admin', content: 'Kính mời các thầy cô dự họp tổ chuyên môn.', timestamp: '2025-11-08T08:30:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg034', conversationId: 'conv013', senderId: 'gv001', senderName: 'Nguyễn Thị Mai', senderRole: 'teacher', content: 'Em xin lỗi thầy, em có việc đột xuất không thể dự họp.', timestamp: '2025-11-08T08:45:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg035', conversationId: 'conv013', senderId: 'admin001', senderName: 'Nguyễn Văn Hiệu', senderRole: 'admin', content: 'Họp tổ ngày 20/11/2025, 14h00 tại Hội trường.', timestamp: '2025-11-08T09:00:00Z', read: false, attachments: [], type: 'text' },

  // Conversation 14 - Group
  { id: 'msg036', conversationId: 'conv014', senderId: 'gv028', senderName: 'Nguyễn Văn Hùng', senderRole: 'teacher', content: 'Nhắn nhở: Đại hội TDTT sắp tới, các em tập luyện chăm chỉ nhé!', timestamp: '2025-11-07T15:00:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg037', conversationId: 'conv014', senderId: 'hs001', senderName: 'Nguyễn Văn Minh', senderRole: 'student', content: 'Dạ, em sẽ cố gắng tập luyện.', timestamp: '2025-11-07T15:10:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg038', conversationId: 'conv014', senderId: 'hs002', senderName: 'Trần Thị Lan', senderRole: 'student', content: 'Đăng ký tham gia bóng đá đại hội TDTT.', timestamp: '2025-11-07T15:20:00Z', read: false, attachments: [], type: 'text' },

  // Conversation 15
  { id: 'msg039', conversationId: 'conv015', senderId: 'gv001', senderName: 'Nguyễn Thị Mai', senderRole: 'teacher', content: 'Thịnh ơi, điểm thi của em rất tốt. Em tiếp tục duy trì nhé.', timestamp: '2025-11-06T17:15:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg040', conversationId: 'conv015', senderId: 'hs063', senderName: 'Lê Đức Thịnh', senderRole: 'student', content: 'Em đã xem lại bài và hiểu rồi. Em cảm ơn thầy.', timestamp: '2025-11-06T17:30:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 16
  { id: 'msg041', conversationId: 'conv016', senderId: 'hs064', senderName: 'Phạm Thị Ngọc Hân', senderRole: 'student', content: 'Cô ơi, cô có thể gửi thêm tài liệu về bài văn nghị luận không ạ?', timestamp: '2025-11-05T13:45:00Z', read: true, attachments: [], type: 'text' },
  { id: 'msg042', conversationId: 'conv016', senderId: 'gv005', senderName: 'Hoàng Thị Lan', senderRole: 'teacher', content: 'Cô sẽ gửi tài liệu tham khảo cho em.', timestamp: '2025-11-05T14:00:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 17
  { id: 'msg043', conversationId: 'conv017', senderId: 'gv026', senderName: 'Phạm Hồng Sơn', senderRole: 'teacher', content: 'LMS đã cập nhật bài giảng mới.', timestamp: '2025-11-04T11:15:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 18
  { id: 'msg044', conversationId: 'conv018', senderId: 'hs065', senderName: 'Hoàng Văn Nam', senderRole: 'student', content: 'Em cần hỗ trợ thêm về phần cơ học.', timestamp: '2025-11-03T16:45:00Z', read: false, attachments: [], type: 'text' },

  // Conversation 19
  { id: 'msg045', conversationId: 'conv019', senderId: 'admin003', senderName: 'Vũ Minh Trung', senderRole: 'admin', content: 'Phòng học đã được sửa chữa xong.', timestamp: '2025-11-02T10:30:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 20
  { id: 'msg046', conversationId: 'conv020', senderId: 'hs032', senderName: 'Trần Thị Hạnh', senderRole: 'student', content: 'Em đã ôn tập kỹ cho bài kiểm tra sắp tới.', timestamp: '2025-11-01T09:00:00Z', read: true, attachments: [], type: 'text' },

  // Conversation 21 - Group
  { id: 'msg047', conversationId: 'conv021', senderId: 'gv030', senderName: 'Bùi Minh Châu', senderRole: 'teacher', content: 'Buổi tới chúng ta học về nhạc cụ truyền thống Việt Nam. Mọi người chuẩn bị đồ dùng cho buổi thực hành âm nhạc.', timestamp: '2025-10-31T14:00:00Z', read: false, attachments: [], type: 'text' },

  // System message
  { id: 'msg048', conversationId: 'conv001', senderId: 'system', senderName: 'Hệ thống', senderRole: 'system', content: 'Cuộc trò chuyện đã được tạo lúc 2025-09-01 10:00:00', timestamp: '2025-09-01T10:00:00Z', read: true, attachments: [], type: 'system' },
];

export default mockMessages;
