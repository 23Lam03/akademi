// mockFines.js - 32 fine records

export const mockFines = [
  // Pending fines
  { id: 'fn001', studentId: 'hs014', borrowId: 'br022', amount: 50000, reason: 'damaged', status: 'pending', dueDate: '2024-06-08', paidDate: null, processedBy: 'staff001', notes: 'Bìa sách bị nhăn nhẹ', createdAt: '2024-05-08T10:45:00Z' },
  { id: 'fn002', studentId: 'hs050', borrowId: 'br050', amount: 30000, reason: 'damaged', status: 'pending', dueDate: '2024-06-04', paidDate: null, processedBy: 'staff002', notes: 'Một số trang bị rách nhẹ', createdAt: '2024-04-04T09:00:00Z' },
  { id: 'fn003', studentId: 'hs003', borrowId: 'br011', amount: 63000, reason: 'late', status: 'pending', dueDate: '2024-06-09', paidDate: null, processedBy: 'staff001', notes: 'Quá hạn 21 ngày', createdAt: '2024-05-09T08:00:00Z' },
  { id: 'fn004', studentId: 'hs007', borrowId: 'br012', amount: 78000, reason: 'late', status: 'pending', dueDate: '2024-06-04', paidDate: null, processedBy: 'staff002', notes: 'Quá hạn 26 ngày', createdAt: '2024-05-04T09:00:00Z' },
  { id: 'fn005', studentId: 'hs012', borrowId: 'br013', amount: 72000, reason: 'late', status: 'pending', dueDate: '2024-06-06', paidDate: null, processedBy: 'staff001', notes: 'Quá hạn 24 ngày', createdAt: '2024-05-06T10:00:00Z' },
  { id: 'fn006', studentId: 'hs018', borrowId: 'br014', amount: 54000, reason: 'late', status: 'pending', dueDate: '2024-06-12', paidDate: null, processedBy: 'staff002', notes: 'Quá hạn 18 ngày', createdAt: '2024-05-12T11:00:00Z' },
  { id: 'fn007', studentId: 'hs022', borrowId: 'br015', amount: 48000, reason: 'late', status: 'pending', dueDate: '2024-06-14', paidDate: null, processedBy: 'staff001', notes: 'Quá hạn 16 ngày', createdAt: '2024-05-14T08:30:00Z' },
  { id: 'fn008', studentId: 'hs041', borrowId: 'br041', amount: 85000, reason: 'lost', status: 'pending', dueDate: '2024-05-24', paidDate: null, processedBy: 'staff001', notes: 'Sách bị mất, đã bồi thường', createdAt: '2024-04-24T09:00:00Z' },
  { id: 'fn009', studentId: 'hs045', borrowId: 'br042', amount: 145000, reason: 'lost', status: 'pending', dueDate: '2024-05-29', paidDate: null, processedBy: 'staff002', notes: 'Sách bị mất, đang xử lý bồi thường', createdAt: '2024-04-29T10:00:00Z' },

  // Paid fines
  { id: 'fn010', studentId: 'hs028', borrowId: 'br031', amount: 5000, reason: 'late', status: 'paid', dueDate: '2024-05-06', paidDate: '2024-05-05T14:00:00Z', processedBy: 'staff002', notes: 'Quá hạn 1 ngày', createdAt: '2024-05-05T10:45:00Z' },
  { id: 'fn011', studentId: 'hs029', borrowId: 'br032', amount: 10000, reason: 'late', status: 'paid', dueDate: '2024-05-07', paidDate: '2024-05-06T15:00:00Z', processedBy: 'staff001', notes: 'Quá hạn 1 ngày', createdAt: '2024-05-06T11:00:00Z' },
  { id: 'fn012', studentId: 'hs051', borrowId: 'br051', amount: 42000, reason: 'late', status: 'paid', dueDate: '2024-02-28', paidDate: '2024-02-28T16:00:00Z', processedBy: 'staff001', notes: 'Quá hạn 14 ngày', createdAt: '2024-02-28T10:15:00Z' },
  { id: 'fn013', studentId: 'hs052', borrowId: 'br052', amount: 28000, reason: 'late', status: 'paid', dueDate: '2024-03-01', paidDate: '2024-03-01T14:00:00Z', processedBy: 'staff002', notes: 'Quá hạn 13 ngày', createdAt: '2024-03-01T08:30:00Z' },
  { id: 'fn014', studentId: 'hs053', borrowId: 'br053', amount: 35000, reason: 'late', status: 'paid', dueDate: '2024-03-03', paidDate: '2024-03-02T15:30:00Z', processedBy: 'staff001', notes: 'Quá hạn 14 ngày', createdAt: '2024-03-02T09:45:00Z' },
  { id: 'fn015', studentId: 'hs054', borrowId: 'br054', amount: 28000, reason: 'late', status: 'paid', dueDate: '2024-03-04', paidDate: '2024-03-04T10:00:00Z', processedBy: 'staff002', notes: 'Quá hạn 13 ngày', createdAt: '2024-03-04T08:15:00Z' },
  { id: 'fn016', studentId: 'hs055', borrowId: 'br055', amount: 45000, reason: 'late', status: 'paid', dueDate: '2024-03-05', paidDate: '2024-03-04T16:00:00Z', processedBy: 'staff001', notes: 'Quá hạn 15 ngày', createdAt: '2024-03-04T09:30:00Z' },
  { id: 'fn017', studentId: 'hs056', borrowId: 'br056', amount: 28000, reason: 'late', status: 'paid', dueDate: '2024-03-06', paidDate: '2024-03-05T14:30:00Z', processedBy: 'staff002', notes: 'Quá hạn 13 ngày', createdAt: '2024-03-05T10:45:00Z' },
  { id: 'fn018', studentId: 'hs057', borrowId: 'br057', amount: 32000, reason: 'late', status: 'paid', dueDate: '2024-03-07', paidDate: '2024-03-06T15:00:00Z', processedBy: 'staff001', notes: 'Quá hạn 14 ngày', createdAt: '2024-03-06T11:00:00Z' },
  { id: 'fn019', studentId: 'hs058', borrowId: 'br058', amount: 28000, reason: 'late', status: 'paid', dueDate: '2024-03-08', paidDate: '2024-03-08T09:15:00Z', processedBy: 'staff002', notes: 'Quá hạn 13 ngày', createdAt: '2024-03-08T08:45:00Z' },
  { id: 'fn020', studentId: 'hs059', borrowId: 'br059', amount: 28000, reason: 'late', status: 'paid', dueDate: '2024-03-09', paidDate: '2024-03-09T10:30:00Z', processedBy: 'staff001', notes: 'Quá hạn 13 ngày', createdAt: '2024-03-09T09:00:00Z' },
  { id: 'fn021', studentId: 'hs060', borrowId: 'br060', amount: 42000, reason: 'late', status: 'paid', dueDate: '2024-03-10', paidDate: '2024-03-09T16:00:00Z', processedBy: 'staff002', notes: 'Quá hạn 14 ngày', createdAt: '2024-03-09T10:30:00Z' },
  { id: 'fn022', studentId: 'hs061', borrowId: 'br061', amount: 42000, reason: 'late', status: 'paid', dueDate: '2024-01-29', paidDate: '2024-01-28T14:00:00Z', processedBy: 'staff001', notes: 'Quá hạn 14 ngày', createdAt: '2024-01-28T08:45:00Z' },
  { id: 'fn023', studentId: 'hs062', borrowId: 'br062', amount: 28000, reason: 'late', status: 'paid', dueDate: '2024-01-30', paidDate: '2024-01-29T15:00:00Z', processedBy: 'staff002', notes: 'Quá hạn 13 ngày', createdAt: '2024-01-29T09:00:00Z' },
  { id: 'fn024', studentId: 'hs063', borrowId: 'br063', amount: 35000, reason: 'late', status: 'paid', dueDate: '2024-01-31', paidDate: '2024-01-30T14:30:00Z', processedBy: 'staff001', notes: 'Quá hạn 14 ngày', createdAt: '2024-01-30T10:00:00Z' },
  { id: 'fn025', studentId: 'hs064', borrowId: 'br064', amount: 28000, reason: 'late', status: 'paid', dueDate: '2024-02-01', paidDate: '2024-01-31T16:00:00Z', processedBy: 'staff002', notes: 'Quá hạn 13 ngày', createdAt: '2024-01-31T08:30:00Z' },
  { id: 'fn026', studentId: 'hs065', borrowId: 'br065', amount: 35000, reason: 'late', status: 'paid', dueDate: '2024-02-02', paidDate: '2024-02-01T15:00:00Z', processedBy: 'staff001', notes: 'Quá hạn 14 ngày', createdAt: '2024-02-01T09:00:00Z' },

  // Waived fines
  { id: 'fn027', studentId: 'hs033', borrowId: 'br033', amount: 20000, reason: 'late', status: 'waived', dueDate: '2024-05-08', paidDate: null, processedBy: 'staff001', notes: 'Miễn phạt do lỗi hệ thống thư viện', createdAt: '2024-05-07T10:30:00Z' },
  { id: 'fn028', studentId: 'hs036', borrowId: 'br037', amount: 15000, reason: 'late', status: 'waived', dueDate: '2024-05-28', paidDate: null, processedBy: 'staff002', notes: 'Miễn phạt cho học sinh gương mẫu', createdAt: '2024-05-27T11:00:00Z' },
  { id: 'fn029', studentId: 'hs042', borrowId: 'br043', amount: 50000, reason: 'damaged', status: 'waived', dueDate: '2024-03-28', paidDate: null, processedBy: 'staff001', notes: 'Miễn phạt do hư hỏng trong quá trình mượn bình thường', createdAt: '2024-03-28T08:15:00Z' },
  { id: 'fn030', studentId: 'hs046', borrowId: 'br046', amount: 25000, reason: 'late', status: 'waived', dueDate: '2024-04-01', paidDate: null, processedBy: 'staff002', notes: 'Miễn phạt do hoàn cảnh đặc biệt', createdAt: '2024-03-31T11:00:00Z' },
];

export default mockFines;
