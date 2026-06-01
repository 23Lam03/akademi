// mockDebts.js - Mock debt/outstanding payment data
// 35+ debt records

export const mockDebts = [
  // Lop 10A1 debts
  { id: 'debt001', studentId: 'hs003', invoiceId: 'inv003', amount: 15000000, paidAmount: 10000000, remainingAmount: 5000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'high', lastReminder: '2025-10-15', notes: 'Đã nhắc nhở 2 lần' },
  
  // Lop 10A2 debts
  { id: 'debt002', studentId: 'hs008', invoiceId: 'inv008', amount: 15000000, paidAmount: 5000000, remainingAmount: 10000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'critical', lastReminder: '2025-10-20', notes: 'Cần liên hệ gấp' },
  
  // Lop 10A3 debts
  { id: 'debt003', studentId: 'hs014', invoiceId: 'inv014', amount: 15000000, paidAmount: 0, remainingAmount: 15000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'critical', lastReminder: '2025-10-25', notes: 'Chưa thanh toán bất kỳ khoản nào' },
  
  // Lop 10A4 debts
  { id: 'debt004', studentId: 'hs019', invoiceId: 'inv019', amount: 15000000, paidAmount: 8000000, remainingAmount: 7000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'high', lastReminder: '2025-10-18', notes: 'Đang trong quá trình thanh toán' },
  
  // Lop 10A6 debts
  { id: 'debt005', studentId: 'hs030', invoiceId: 'inv030', amount: 15000000, paidAmount: 0, remainingAmount: 15000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'critical', lastReminder: '2025-10-22', notes: 'Không liên lạc được' },
  
  // Lop 11A1 debts
  { id: 'debt006', studentId: 'hs035', invoiceId: 'inv035', amount: 16000000, paidAmount: 10000000, remainingAmount: 6000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'high', lastReminder: '2025-10-12', notes: 'Đã gửi thông báo' },
  
  // Lop 11A4 debts
  { id: 'debt007', studentId: 'hs050', invoiceId: 'inv050', amount: 16000000, paidAmount: 12000000, remainingAmount: 4000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'medium', lastReminder: '2025-10-10', notes: 'Sẽ thanh toán trong tháng' },
  
  // Lop 11A6 debts
  { id: 'debt008', studentId: 'hs058', invoiceId: 'inv058', amount: 16000000, paidAmount: 0, remainingAmount: 16000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'critical', lastReminder: '2025-10-15', notes: 'Gia đình khó khăn, đang xin hỗ trợ' },
  
  // Lop 12A2 debts
  { id: 'debt009', studentId: 'hs069', invoiceId: 'inv069', amount: 17000000, paidAmount: 8000000, remainingAmount: 9000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'high', lastReminder: '2025-10-20', notes: 'Đang chờ hỗ trợ từ địa phương' },
  
  // Lop 12A5 debts
  { id: 'debt010', studentId: 'hs082', invoiceId: 'inv082', amount: 17000000, paidAmount: 10000000, remainingAmount: 7000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'high', lastReminder: '2025-10-18', notes: 'Đã thanh toán một phần' },
  
  // Lop 12A6 debts
  { id: 'debt011', studentId: 'hs089', invoiceId: 'inv089', amount: 17000000, paidAmount: 0, remainingAmount: 17000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'critical', lastReminder: '2025-10-25', notes: 'Chưa thanh toán, cần liên hệ' },

  // Due soon debts
  { id: 'debt012', studentId: 'hs041', invoiceId: 'inv041', amount: 16000000, paidAmount: 8000000, remainingAmount: 8000000, dueDate: '2025-11-15', overdueDays: 0, status: 'due_soon', warningLevel: 'medium', lastReminder: '2025-10-28', notes: 'Thanh toán đợt 2 vào ngày 15/11' },
  { id: 'debt013', studentId: 'hs053', invoiceId: 'inv053', amount: 16000000, paidAmount: 10000000, remainingAmount: 6000000, dueDate: '2025-11-20', overdueDays: 0, status: 'due_soon', warningLevel: 'low', lastReminder: '2025-10-25', notes: 'Sẽ thanh toán đầy đủ' },
  { id: 'debt014', studentId: 'hs066', invoiceId: 'inv066', amount: 17000000, paidAmount: 12000000, remainingAmount: 5000000, dueDate: '2025-11-25', overdueDays: 0, status: 'due_soon', warningLevel: 'low', lastReminder: null, notes: 'Thanh toán đúng hạn' },
  { id: 'debt015', studentId: 'hs078', invoiceId: 'inv078', amount: 17000000, paidAmount: 10000000, remainingAmount: 7000000, dueDate: '2025-11-30', overdueDays: 0, status: 'due_soon', warningLevel: 'medium', lastReminder: null, notes: 'Đang chuẩn bị thanh toán' },
  { id: 'debt016', studentId: 'hs085', invoiceId: 'inv085', amount: 17000000, paidAmount: 15000000, remainingAmount: 2000000, dueDate: '2025-12-01', overdueDays: 0, status: 'due_soon', warningLevel: 'low', lastReminder: null, notes: 'Thanh toán phần còn lại' },

  // Paid debts (recently paid)
  { id: 'debt017', studentId: 'hs003', invoiceId: 'inv003', amount: 15000000, paidAmount: 15000000, remainingAmount: 0, dueDate: '2025-09-15', overdueDays: 0, status: 'paid', warningLevel: null, lastReminder: null, notes: 'Đã thanh toán đầy đủ ngày 15/10' },
  { id: 'debt018', studentId: 'hs008', invoiceId: 'inv008', amount: 15000000, paidAmount: 15000000, remainingAmount: 0, dueDate: '2025-09-15', overdueDays: 0, status: 'paid', warningLevel: null, lastReminder: null, notes: 'Đã thanh toán đầy đủ ngày 20/10' },
  { id: 'debt019', studentId: 'hs019', invoiceId: 'inv019', amount: 15000000, paidAmount: 15000000, remainingAmount: 0, dueDate: '2025-09-15', overdueDays: 0, status: 'paid', warningLevel: null, lastReminder: null, notes: 'Đã thanh toán đầy đủ ngày 25/10' },
  { id: 'debt020', studentId: 'hs035', invoiceId: 'inv035', amount: 16000000, paidAmount: 16000000, remainingAmount: 0, dueDate: '2025-09-15', overdueDays: 0, status: 'paid', warningLevel: null, lastReminder: null, notes: 'Đã thanh toán đầy đủ ngày 28/10' },
  { id: 'debt021', studentId: 'hs050', invoiceId: 'inv050', amount: 16000000, paidAmount: 16000000, remainingAmount: 0, dueDate: '2025-09-15', overdueDays: 0, status: 'paid', warningLevel: null, lastReminder: null, notes: 'Đã thanh toán đầy đủ ngày 30/10' },
  { id: 'debt022', studentId: 'hs069', invoiceId: 'inv069', amount: 17000000, paidAmount: 17000000, remainingAmount: 0, dueDate: '2025-09-15', overdueDays: 0, status: 'paid', warningLevel: null, lastReminder: null, notes: 'Đã thanh toán đầy đủ ngày 22/10' },
  { id: 'debt023', studentId: 'hs082', invoiceId: 'inv082', amount: 17000000, paidAmount: 17000000, remainingAmount: 0, dueDate: '2025-09-15', overdueDays: 0, status: 'paid', warningLevel: null, lastReminder: null, notes: 'Đã thanh toán đầy đủ ngày 18/10' },

  // Additional overdue debts
  { id: 'debt024', studentId: 'hs093', invoiceId: 'inv093', amount: 17000000, paidAmount: 7000000, remainingAmount: 10000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'high', lastReminder: '2025-10-15', notes: 'Gia đình có hoàn cảnh khó khăn' },
  { id: 'debt025', studentId: 'hs099', invoiceId: 'inv099', amount: 17000000, paidAmount: 12000000, remainingAmount: 5000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'medium', lastReminder: '2025-10-20', notes: 'Sẽ thanh toán trong tháng 11' },
  { id: 'debt026', studentId: 'hs014', invoiceId: 'inv014', amount: 15000000, paidAmount: 5000000, remainingAmount: 10000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'critical', lastReminder: '2025-10-22', notes: 'Cần theo dõi sát' },
  { id: 'debt027', studentId: 'hs030', invoiceId: 'inv030', amount: 15000000, paidAmount: 5000000, remainingAmount: 10000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'high', lastReminder: '2025-10-18', notes: 'Đang liên hệ phụ huynh' },

  // BT12A1 debts
  { id: 'debt028', studentId: 'hs093', invoiceId: 'inv093', amount: 17000000, paidAmount: 5000000, remainingAmount: 12000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'high', lastReminder: '2025-10-25', notes: 'Gia đình có 3 con theo học' },
  
  // BT12A2 debts
  { id: 'debt029', studentId: 'hs097', invoiceId: 'inv097', amount: 17000000, paidAmount: 10000000, remainingAmount: 7000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'high', lastReminder: '2025-10-12', notes: 'Đang xin gia hạn' },
  { id: 'debt030', studentId: 'hs099', invoiceId: 'inv099', amount: 17000000, paidAmount: 8000000, remainingAmount: 9000000, dueDate: '2025-09-15', overdueDays: 45, status: 'overdue', warningLevel: 'critical', lastReminder: '2025-10-28', notes: 'Cần họp phụ huynh' },

  // More due soon
  { id: 'debt031', studentId: 'hs001', invoiceId: 'inv101', amount: 15000000, paidAmount: 10000000, remainingAmount: 5000000, dueDate: '2025-11-10', overdueDays: 0, status: 'due_soon', warningLevel: 'low', lastReminder: null, notes: 'Thanh toán định kỳ' },
  { id: 'debt032', studentId: 'hs011', invoiceId: 'inv102', amount: 15000000, paidAmount: 10000000, remainingAmount: 5000000, dueDate: '2025-11-12', overdueDays: 0, status: 'due_soon', warningLevel: 'low', lastReminder: null, notes: 'Sẽ thanh toán đúng hạn' },
  { id: 'debt033', studentId: 'hs022', invoiceId: 'inv103', amount: 15000000, paidAmount: 12000000, remainingAmount: 3000000, dueDate: '2025-11-15', overdueDays: 0, status: 'due_soon', warningLevel: 'low', lastReminder: null, notes: 'Thanh toán phần còn lại' },
  { id: 'debt034', studentId: 'hs032', invoiceId: 'inv104', amount: 16000000, paidAmount: 10000000, remainingAmount: 6000000, dueDate: '2025-11-18', overdueDays: 0, status: 'due_soon', warningLevel: 'medium', lastReminder: null, notes: 'Đang chuẩn bị thanh toán' },
  { id: 'debt035', studentId: 'hs042', invoiceId: 'inv105', amount: 16000000, paidAmount: 12000000, remainingAmount: 4000000, dueDate: '2025-11-20', overdueDays: 0, status: 'due_soon', warningLevel: 'low', lastReminder: null, notes: 'Sẽ thanh toán đầy đủ' },
];

export const debtStatus = {
  overdue: { label: 'Quá hạn', color: 'danger' },
  due_soon: { label: 'Sắp đến hạn', color: 'warning' },
  paid: { label: 'Đã trả', color: 'success' },
};

export default mockDebts;
