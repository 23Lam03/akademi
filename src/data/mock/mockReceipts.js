// mockReceipts.js - Mock receipt/payment voucher data
// 60+ receipt records

export const mockReceipts = [
  // Lop 10A1 receipts
  { id: 'rc001', receiptNumber: 'PT-2025-001', studentId: 'hs001', invoiceId: 'inv001', paymentDate: '2025-08-20', amount: 14000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-20T10:30:00' },
  { id: 'rc002', receiptNumber: 'PT-2025-002', studentId: 'hs002', invoiceId: 'inv002', paymentDate: '2025-08-25', amount: 11300000, paymentMethod: 'cash', receivedBy: 'Trần Văn B', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-25T14:15:00' },
  { id: 'rc003', receiptNumber: 'PT-2025-003', studentId: 'hs003', invoiceId: 'inv003', paymentDate: '2025-09-01', amount: 10000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán một phần', createdAt: '2025-09-01T09:00:00' },
  { id: 'rc004', receiptNumber: 'PT-2025-004', studentId: 'hs004', invoiceId: 'inv004', paymentDate: '2025-08-18', amount: 13500000, paymentMethod: 'e_wallet', receivedBy: 'Lê Thị C', notes: 'Thanh toán qua Momo', createdAt: '2025-08-18T16:45:00' },
  { id: 'rc005', receiptNumber: 'PT-2025-005', studentId: 'hs005', invoiceId: 'inv005', paymentDate: '2025-08-22', amount: 9000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Đã trừ học bổng', createdAt: '2025-08-22T11:20:00' },

  // Lop 10A2 receipts
  { id: 'rc006', receiptNumber: 'PT-2025-006', studentId: 'hs006', invoiceId: 'inv006', paymentDate: '2025-08-19', amount: 15000000, paymentMethod: 'cash', receivedBy: 'Trần Văn B', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-19T10:00:00' },
  { id: 'rc007', receiptNumber: 'PT-2025-007', studentId: 'hs007', invoiceId: 'inv007', paymentDate: '2025-08-28', amount: 14000000, paymentMethod: 'card', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán bằng thẻ', createdAt: '2025-08-28T15:30:00' },
  { id: 'rc008', receiptNumber: 'PT-2025-008', studentId: 'hs008', invoiceId: 'inv008', paymentDate: '2025-09-05', amount: 5000000, paymentMethod: 'bank_transfer', receivedBy: 'Lê Thị C', notes: 'Thanh toán một phần', createdAt: '2025-09-05T09:45:00' },
  { id: 'rc009', receiptNumber: 'PT-2025-009', studentId: 'hs009', invoiceId: 'inv009', paymentDate: '2025-08-21', amount: 15000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-21T14:00:00' },
  { id: 'rc010', receiptNumber: 'PT-2025-010', studentId: 'hs010', invoiceId: 'inv010', paymentDate: '2025-08-24', amount: 15000000, paymentMethod: 'e_wallet', receivedBy: 'Trần Văn B', notes: 'Thanh toán qua ZaloPay', createdAt: '2025-08-24T16:20:00' },

  // Lop 10A3 receipts
  { id: 'rc011', receiptNumber: 'PT-2025-011', studentId: 'hs011', invoiceId: 'inv011', paymentDate: '2025-08-17', amount: 10000000, paymentMethod: 'cash', receivedBy: 'Lê Thị C', notes: 'Đã trừ học bổng xuất sắc', createdAt: '2025-08-17T11:00:00' },
  { id: 'rc012', receiptNumber: 'PT-2025-012', studentId: 'hs012', invoiceId: 'inv012', paymentDate: '2025-08-23', amount: 15000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-23T10:30:00' },
  { id: 'rc013', receiptNumber: 'PT-2025-013', studentId: 'hs013', invoiceId: 'inv013', paymentDate: '2025-08-26', amount: 13500000, paymentMethod: 'card', receivedBy: 'Trần Văn B', notes: 'Giảm giá anh chị em', createdAt: '2025-08-26T14:15:00' },
  { id: 'rc014', receiptNumber: 'PT-2025-014', studentId: 'hs014', invoiceId: 'inv014', paymentDate: '2025-09-10', amount: 5000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán một phần lần 1', createdAt: '2025-09-10T09:00:00' },
  { id: 'rc015', receiptNumber: 'PT-2025-015', studentId: 'hs015', invoiceId: 'inv015', paymentDate: '2025-08-20', amount: 15000000, paymentMethod: 'bank_transfer', receivedBy: 'Lê Thị C', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-20T15:45:00' },

  // Lop 10A4 receipts
  { id: 'rc016', receiptNumber: 'PT-2025-016', studentId: 'hs016', invoiceId: 'inv016', paymentDate: '2025-08-16', amount: 9000000, paymentMethod: 'cash', receivedBy: 'Trần Văn B', notes: 'Học bổng tài năng', createdAt: '2025-08-16T10:00:00' },
  { id: 'rc017', receiptNumber: 'PT-2025-017', studentId: 'hs017', invoiceId: 'inv017', paymentDate: '2025-08-27', amount: 15000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-27T14:30:00' },
  { id: 'rc018', receiptNumber: 'PT-2025-018', studentId: 'hs018', invoiceId: 'inv018', paymentDate: '2025-08-18', amount: 14000000, paymentMethod: 'e_wallet', receivedBy: 'Lê Thị C', notes: 'Giảm 5% thanh toán sớm', createdAt: '2025-08-18T16:00:00' },
  { id: 'rc019', receiptNumber: 'PT-2025-019', studentId: 'hs019', invoiceId: 'inv019', paymentDate: '2025-09-03', amount: 8000000, paymentMethod: 'bank_transfer', receivedBy: 'Trần Văn B', notes: 'Thanh toán một phần', createdAt: '2025-09-03T11:20:00' },
  { id: 'rc020', receiptNumber: 'PT-2025-020', studentId: 'hs020', invoiceId: 'inv020', paymentDate: '2025-08-25', amount: 15000000, paymentMethod: 'card', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán bằng thẻ', createdAt: '2025-08-25T09:15:00' },

  // Lop 10A5 receipts
  { id: 'rc021', receiptNumber: 'PT-2025-021', studentId: 'hs021', invoiceId: 'inv021', paymentDate: '2025-08-29', amount: 15000000, paymentMethod: 'bank_transfer', receivedBy: 'Lê Thị C', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-29T10:00:00' },
  { id: 'rc022', receiptNumber: 'PT-2025-022', studentId: 'hs022', invoiceId: 'inv022', paymentDate: '2025-08-15', amount: 10000000, paymentMethod: 'cash', receivedBy: 'Trần Văn B', notes: 'Học bổng xuất sắc', createdAt: '2025-08-15T14:30:00' },
  { id: 'rc023', receiptNumber: 'PT-2025-023', studentId: 'hs023', invoiceId: 'inv023', paymentDate: '2025-08-22', amount: 15000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-22T11:45:00' },
  { id: 'rc024', receiptNumber: 'PT-2025-024', studentId: 'hs024', invoiceId: 'inv024', paymentDate: '2025-08-28', amount: 13500000, paymentMethod: 'e_wallet', receivedBy: 'Lê Thị C', notes: 'Giảm giá anh chị em', createdAt: '2025-08-28T15:00:00' },
  { id: 'rc025', receiptNumber: 'PT-2025-025', studentId: 'hs025', invoiceId: 'inv025', paymentDate: '2025-08-19', amount: 15000000, paymentMethod: 'bank_transfer', receivedBy: 'Trần Văn B', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-19T10:20:00' },

  // Lop 10A6 receipts
  { id: 'rc026', receiptNumber: 'PT-2025-026', studentId: 'hs026', invoiceId: 'inv026', paymentDate: '2025-08-24', amount: 15000000, paymentMethod: 'cash', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-24T14:00:00' },
  { id: 'rc027', receiptNumber: 'PT-2025-027', studentId: 'hs027', invoiceId: 'inv027', paymentDate: '2025-08-16', amount: 9000000, paymentMethod: 'bank_transfer', receivedBy: 'Lê Thị C', notes: 'Học bổng xuất sắc', createdAt: '2025-08-16T09:30:00' },
  { id: 'rc028', receiptNumber: 'PT-2025-028', studentId: 'hs028', invoiceId: 'inv028', paymentDate: '2025-08-27', amount: 14000000, paymentMethod: 'card', receivedBy: 'Trần Văn B', notes: 'Giảm 5% thanh toán sớm', createdAt: '2025-08-27T16:45:00' },
  { id: 'rc029', receiptNumber: 'PT-2025-029', studentId: 'hs029', invoiceId: 'inv029', paymentDate: '2025-08-20', amount: 15000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-20T11:00:00' },
  { id: 'rc030', receiptNumber: 'PT-2025-030', studentId: 'hs030', invoiceId: 'inv030', paymentDate: '2025-09-15', amount: 10000000, paymentMethod: 'bank_transfer', receivedBy: 'Lê Thị C', notes: 'Thanh toán một phần', createdAt: '2025-09-15T10:30:00' },

  // Lop 11A1 receipts
  { id: 'rc031', receiptNumber: 'PT-2025-031', studentId: 'hs031', invoiceId: 'inv031', paymentDate: '2025-08-21', amount: 16000000, paymentMethod: 'bank_transfer', receivedBy: 'Trần Văn B', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-21T14:45:00' },
  { id: 'rc032', receiptNumber: 'PT-2025-032', studentId: 'hs032', invoiceId: 'inv032', paymentDate: '2025-08-18', amount: 12000000, paymentMethod: 'cash', receivedBy: 'Nguyễn Thị A', notes: 'Học bổng xuất sắc', createdAt: '2025-08-18T10:15:00' },
  { id: 'rc033', receiptNumber: 'PT-2025-033', studentId: 'hs033', invoiceId: 'inv033', paymentDate: '2025-08-26', amount: 14400000, paymentMethod: 'bank_transfer', receivedBy: 'Lê Thị C', notes: 'Giảm 5% anh chị em', createdAt: '2025-08-26T15:00:00' },
  { id: 'rc034', receiptNumber: 'PT-2025-034', studentId: 'hs034', invoiceId: 'inv034', paymentDate: '2025-08-17', amount: 16000000, paymentMethod: 'e_wallet', receivedBy: 'Trần Văn B', notes: 'Thanh toán qua Momo', createdAt: '2025-08-17T16:30:00' },
  { id: 'rc035', receiptNumber: 'PT-2025-035', studentId: 'hs035', invoiceId: 'inv035', paymentDate: '2025-09-02', amount: 10000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán một phần', createdAt: '2025-09-02T09:45:00' },

  // Lop 11A2 receipts
  { id: 'rc036', receiptNumber: 'PT-2025-036', studentId: 'hs036', invoiceId: 'inv036', paymentDate: '2025-08-22', amount: 16000000, paymentMethod: 'bank_transfer', receivedBy: 'Lê Thị C', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-22T11:30:00' },
  { id: 'rc037', receiptNumber: 'PT-2025-037', studentId: 'hs037', invoiceId: 'inv037', paymentDate: '2025-08-25', amount: 15000000, paymentMethod: 'card', receivedBy: 'Trần Văn B', notes: 'Giảm 5% thanh toán sớm', createdAt: '2025-08-25T14:00:00' },
  { id: 'rc038', receiptNumber: 'PT-2025-038', studentId: 'hs038', invoiceId: 'inv038', paymentDate: '2025-08-19', amount: 11000000, paymentMethod: 'cash', receivedBy: 'Nguyễn Thị A', notes: 'Học bổng xuất sắc', createdAt: '2025-08-19T10:00:00' },
  { id: 'rc039', receiptNumber: 'PT-2025-039', studentId: 'hs039', invoiceId: 'inv039', paymentDate: '2025-08-28', amount: 16000000, paymentMethod: 'bank_transfer', receivedBy: 'Lê Thị C', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-28T15:30:00' },
  { id: 'rc040', receiptNumber: 'PT-2025-040', studentId: 'hs040', invoiceId: 'inv040', paymentDate: '2025-08-23', amount: 16000000, paymentMethod: 'e_wallet', receivedBy: 'Trần Văn B', notes: 'Thanh toán qua ZaloPay', createdAt: '2025-08-23T16:00:00' },

  // Lop 11A3 receipts
  { id: 'rc041', receiptNumber: 'PT-2025-041', studentId: 'hs041', invoiceId: 'inv041', paymentDate: '2025-08-29', amount: 16000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-29T10:45:00' },
  { id: 'rc042', receiptNumber: 'PT-2025-042', studentId: 'hs042', invoiceId: 'inv042', paymentDate: '2025-08-16', amount: 13000000, paymentMethod: 'cash', receivedBy: 'Lê Thị C', notes: 'Học bổng tài năng', createdAt: '2025-08-16T14:15:00' },
  { id: 'rc043', receiptNumber: 'PT-2025-043', studentId: 'hs043', invoiceId: 'inv043', paymentDate: '2025-08-24', amount: 14400000, paymentMethod: 'card', receivedBy: 'Trần Văn B', notes: 'Giảm 5% anh chị em', createdAt: '2025-08-24T11:30:00' },
  { id: 'rc044', receiptNumber: 'PT-2025-044', studentId: 'hs044', invoiceId: 'inv044', paymentDate: '2025-08-20', amount: 16000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-20T09:00:00' },
  { id: 'rc045', receiptNumber: 'PT-2025-045', studentId: 'hs045', invoiceId: 'inv045', paymentDate: '2025-08-27', amount: 16000000, paymentMethod: 'bank_transfer', receivedBy: 'Lê Thị C', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-27T15:45:00' },

  // Lop 11A4 receipts
  { id: 'rc046', receiptNumber: 'PT-2025-046', studentId: 'hs046', invoiceId: 'inv046', paymentDate: '2025-08-21', amount: 16000000, paymentMethod: 'cash', receivedBy: 'Trần Văn B', notes: 'Thanh toán đầy đủ', createdAt: '2025-08-21T10:30:00' },
  { id: 'rc047', receiptNumber: 'PT-2025-047', studentId: 'hs047', invoiceId: 'inv047', paymentDate: '2025-08-18', amount: 14000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Học bổng xuất sắc', createdAt: '2025-08-18T14:00:00' },
  { id: 'rc048', receiptNumber: 'PT-2025-048', studentId: 'hs048', invoiceId: 'inv048', paymentDate: '2025-08-25', amount: 15500000, paymentMethod: 'e_wallet', receivedBy: 'Lê Thị C', notes: 'Giảm 5% thanh toán sớm', createdAt: '2025-08-25T16:15:00' },
  { id: 'rc049', receiptNumber: 'PT-2025-049', studentId: 'hs049', invoiceId: 'inv049', paymentDate: '2025-08-17', amount: 13500000, paymentMethod: 'cash', receivedBy: 'Trần Văn B', notes: 'Học bổng xuất sắc', createdAt: '2025-08-17T11:00:00' },
  { id: 'rc050', receiptNumber: 'PT-2025-050', studentId: 'hs050', invoiceId: 'inv050', paymentDate: '2025-09-04', amount: 12000000, paymentMethod: 'bank_transfer', receivedBy: 'Nguyễn Thị A', notes: 'Thanh toán một phần', createdAt: '2025-09-04T10:15:00' },

  // Fee receipts
  { id: 'rc051', receiptNumber: 'PT-2025-051', studentId: 'hs001', invoiceId: null, paymentDate: '2025-09-10', amount: 500000, paymentMethod: 'cash', receivedBy: 'Lê Thị C', notes: 'Phí đăng ký thi học sinh giỏi', createdAt: '2025-09-10T09:30:00' },
  { id: 'rc052', receiptNumber: 'PT-2025-052', studentId: 'hs002', invoiceId: null, paymentDate: '2025-09-11', amount: 300000, paymentMethod: 'bank_transfer', receivedBy: 'Trần Văn B', notes: 'Phí tham gia CLB Tiếng Anh', createdAt: '2025-09-11T10:00:00' },
  { id: 'rc053', receiptNumber: 'PT-2025-053', studentId: 'hs032', invoiceId: null, paymentDate: '2025-09-12', amount: 450000, paymentMethod: 'e_wallet', receivedBy: 'Nguyễn Thị A', notes: 'Phí thi thử TOEIC', createdAt: '2025-09-12T14:30:00' },
  { id: 'rc054', receiptNumber: 'PT-2025-054', studentId: 'hs011', invoiceId: null, paymentDate: '2025-09-13', amount: 200000, paymentMethod: 'cash', receivedBy: 'Lê Thị C', notes: 'Phí in tài liệu học tập', createdAt: '2025-09-13T11:15:00' },
  { id: 'rc055', receiptNumber: 'PT-2025-055', studentId: 'hs016', invoiceId: null, paymentDate: '2025-09-14', amount: 600000, paymentMethod: 'bank_transfer', receivedBy: 'Trần Văn B', notes: 'Phí tham gia Olympic', createdAt: '2025-09-14T15:00:00' },

  // Additional receipts
  { id: 'rc056', receiptNumber: 'PT-2025-056', studentId: 'hs027', invoiceId: null, paymentDate: '2025-09-15', amount: 350000, paymentMethod: 'cash', receivedBy: 'Nguyễn Thị A', notes: 'Phí sử dụng thư viện', createdAt: '2025-09-15T10:00:00' },
  { id: 'rc057', receiptNumber: 'PT-2025-057', studentId: 'hs042', invoiceId: null, paymentDate: '2025-09-16', amount: 800000, paymentMethod: 'card', receivedBy: 'Lê Thị C', notes: 'Phí tham gia CLB Robotics', createdAt: '2025-09-16T14:45:00' },
  { id: 'rc058', receiptNumber: 'PT-2025-058', studentId: 'hs049', invoiceId: null, paymentDate: '2025-09-17', amount: 250000, paymentMethod: 'bank_transfer', receivedBy: 'Trần Văn B', notes: 'Phí sử dụng phòng gym', createdAt: '2025-09-17T09:30:00' },
  { id: 'rc059', receiptNumber: 'PT-2025-059', studentId: 'hs022', invoiceId: null, paymentDate: '2025-09-18', amount: 400000, paymentMethod: 'e_wallet', receivedBy: 'Nguyễn Thị A', notes: 'Phí tham gia CLB Âm nhạc', createdAt: '2025-09-18T11:00:00' },
  { id: 'rc060', receiptNumber: 'PT-2025-060', studentId: 'hs047', invoiceId: null, paymentDate: '2025-09-19', amount: 150000, paymentMethod: 'cash', receivedBy: 'Lê Thị C', notes: 'Phí cấp bản sao học bạ', createdAt: '2025-09-19T15:30:00' },
];

export default mockReceipts;
