// mockDiscounts.js - Mock discount data
// 25+ discount records

export const mockDiscounts = [
  // Sibling Discounts
  { id: 'disc001', name: 'Giảm giá anh chị em', type: 'sibling', value: 5, studentId: 'hs004', academicYear: '2025-2026', semester: 1, reason: 'Có anh/chị em đang học tại trường', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc002', name: 'Giảm giá anh chị em', type: 'sibling', value: 5, studentId: 'hs013', academicYear: '2025-2026', semester: 1, reason: 'Có 2 anh chị em đang học', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc003', name: 'Giảm giá anh chị em', type: 'sibling', value: 5, studentId: 'hs024', academicYear: '2025-2026', semester: 1, reason: 'Anh ruột đang học lớp 11A2', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc004', name: 'Giảm giá anh chị em', type: 'sibling', value: 5, studentId: 'hs033', academicYear: '2025-2026', semester: 1, reason: 'Chị gái đang học lớp 12A1', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc005', name: 'Giảm giá anh chị em', type: 'sibling', value: 5, studentId: 'hs043', academicYear: '2025-2026', semester: 1, reason: 'Em ruột đang học lớp 10A5', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc006', name: 'Giảm giá anh chị em', type: 'sibling', value: 5, studentId: 'hs048', academicYear: '2025-2026', semester: 1, reason: 'Có anh chị em theo học', status: 'used', validUntil: '2025-09-30', createdAt: ' ' },
  { id: 'disc007', name: 'Giảm giá anh chị em', type: 'sibling', value: 5, studentId: 'hs094', academicYear: '2025-2026', semester: 1, reason: 'Chị gái học cùng trường', status: 'active', validUntil: '2026-06-30', createdAt: '2025-09-01' },

  // Early Payment Discounts
  { id: 'disc008', name: 'Giảm 5% thanh toán sớm', type: 'early_payment', value: 5, studentId: 'hs001', academicYear: '2025-2026', semester: 1, reason: 'Thanh toán trước ngày 20/08', status: 'used', validUntil: '2025-08-20', createdAt: '2025-08-01' },
  { id: 'disc009', name: 'Giảm 5% thanh toán sớm', type: 'early_payment', value: 5, studentId: 'hs007', academicYear: '2025-2026', semester: 1, reason: 'Thanh toán trước ngày 20/08', status: 'used', validUntil: '2025-08-20', createdAt: '2025-08-01' },
  { id: 'disc010', name: 'Giảm 5% thanh toán sớm', type: 'early_payment', value: 5, studentId: 'hs018', academicYear: '2025-2026', semester: 1, reason: 'Thanh toán trước ngày 20/08', status: 'used', validUntil: '2025-08-20', createdAt: '2025-08-01' },
  { id: 'disc011', name: 'Giảm 5% thanh toán sớm', type: 'early_payment', value: 5, studentId: 'hs028', academicYear: '2025-2026', semester: 1, reason: 'Thanh toán trước ngày 20/08', status: 'used', validUntil: '2025-08-20', createdAt: '2025-08-01' },
  { id: 'disc012', name: 'Giảm 5% thanh toán sớm', type: 'early_payment', value: 5, studentId: 'hs037', academicYear: '2025-2026', semester: 1, reason: 'Thanh toán trước ngày 20/08', status: 'used', validUntil: '2025-08-20', createdAt: '2025-08-01' },
  { id: 'disc013', name: 'Giảm 5% thanh toán sớm', type: 'early_payment', value: 5, studentId: 'hs056', academicYear: '2025-2026', semester: 1, reason: 'Thanh toán trước ngày 20/08', status: 'used', validUntil: '2025-08-20', createdAt: '2025-08-01' },
  { id: 'disc014', name: 'Giảm 3% thanh toán sớm HK2', type: 'early_payment', value: 3, studentId: 'hs001', academicYear: '2025-2026', semester: 2, reason: 'Thanh toán trước ngày 15/01/2026', status: 'active', validUntil: '2026-01-15', createdAt: '2025-12-01' },
  { id: 'disc015', name: 'Giảm 3% thanh toán sớm HK2', type: 'early_payment', value: 3, studentId: 'hs002', academicYear: '2025-2026', semester: 2, reason: 'Thanh toán trước ngày 15/01/2026', status: 'active', validUntil: '2026-01-15', createdAt: '2025-12-01' },

  // Special Discounts
  { id: 'disc016', name: 'Giảm 10% cho con CBVC', type: 'special', value: 10, studentId: 'hs041', academicYear: '2025-2026', semester: 1, reason: 'Là con cán bộ viên chức nhà trường', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc017', name: 'Giảm 15% cho gia đình có hoàn cảnh đặc biệt', type: 'special', value: 15, studentId: 'hs058', academicYear: '2025-2026', semester: 1, reason: 'Gia đình có hoàn cảnh đặc biệt khó khăn', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc018', name: 'Giảm 20% cho học sinh vùng sâu', type: 'special', value: 20, studentId: 'hs097', academicYear: '2025-2026', semester: 1, reason: 'Học sinh đến từ vùng sâu vùng xa', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc019', name: 'Giảm 10% cho học sinh giỏi', type: 'special', value: 10, studentId: 'hs061', academicYear: '2025-2026', semester: 1, reason: 'Top 10 học sinh xuất sắc năm học trước', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc020', name: 'Giảm 5% cho học sinh tích cực', type: 'special', value: 5, studentId: 'hs062', academicYear: '2025-2026', semester: 1, reason: 'Tham gia tích cực các hoạt động trường', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc021', name: 'Giảm 10% cho cựu học sinh', type: 'special', value: 10, studentId: 'hs091', academicYear: '2025-2026', semester: 1, reason: 'Là cựu học sinh trường', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc022', name: 'Giảm 8% cho anh hùng lao động', type: 'special', value: 8, studentId: 'hs069', academicYear: '2025-2026', semester: 1, reason: 'Gia đình có công với cách mạng', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },
  { id: 'disc023', name: 'Giảm 5% thanh toán online', type: 'special', value: 5, studentId: 'hs074', academicYear: '2025-2026', semester: 1, reason: 'Thanh toán qua chuyển khoản online', status: 'used', validUntil: '2025-09-30', createdAt: '2025-08-01' },

  // Expired/Used Discounts
  { id: 'disc024', name: 'Giảm 5% thanh toán sớm HK2 2024', type: 'early_payment', value: 5, studentId: 'hs001', academicYear: '2024-2025', semester: 2, reason: 'Thanh toán trước ngày 15/01/2025', status: 'expired', validUntil: '2025-01-15', createdAt: '2024-12-01' },
  { id: 'disc025', name: 'Giảm giá anh chị em 2024', type: 'sibling', value: 5, studentId: 'hs004', academicYear: '2024-2025', semester: 2, reason: 'Có anh chị em đang học', status: 'expired', validUntil: '2025-06-30', createdAt: '2024-09-01' },
];

export const discountTypes = {
  sibling: { label: 'Giảm anh chị em', color: 'info' },
  early_payment: { label: 'Giảm đóng sớm', color: 'success' },
  special: { label: 'Ưu đãi đặc biệt', color: 'warning' },
};

export default mockDiscounts;
