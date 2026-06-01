// mockTuition.js - 200 giao dịch học phí
// Relationships: linked to students (studentId, studentName)

export const mockTuition = [
  // Học sinh 10A1
  { id: 'tu001', studentId: 'hs001', studentName: 'Nguyễn Văn Minh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu002', studentId: 'hs002', studentName: 'Trần Thị Lan', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu003', studentId: 'hs003', studentName: 'Lê Hoàng Nam', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu004', studentId: 'hs004', studentName: 'Phạm Thu Hà', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu005', studentId: 'hs005', studentName: 'Hoàng Đức Anh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu006', studentId: 'hs001', studentName: 'Nguyễn Văn Minh', month: '2025-10', amount: 1500000, paymentDate: '2025-09-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu007', studentId: 'hs002', studentName: 'Trần Thị Lan', month: '2025-10', amount: 1500000, paymentDate: '2025-09-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu008', studentId: 'hs003', studentName: 'Lê Hoàng Nam', month: '2025-10', amount: 1500000, paymentDate: '2025-09-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu009', studentId: 'hs004', studentName: 'Phạm Thu Hà', month: '2025-10', amount: 1500000, paymentDate: '2025-09-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu010', studentId: 'hs005', studentName: 'Hoàng Đức Anh', month: '2025-10', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'unpaid' },
  { id: 'tu011', studentId: 'hs001', studentName: 'Nguyễn Văn Minh', month: '2025-11', amount: 1500000, paymentDate: '2025-10-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu012', studentId: 'hs002', studentName: 'Trần Thị Lan', month: '2025-11', amount: 1500000, paymentDate: '2025-10-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu013', studentId: 'hs003', studentName: 'Lê Hoàng Nam', month: '2025-11', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'partial' },
  { id: 'tu014', studentId: 'hs004', studentName: 'Phạm Thu Hà', month: '2025-11', amount: 1500000, paymentDate: '2025-10-28', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu015', studentId: 'hs005', studentName: 'Hoàng Đức Anh', month: '2025-11', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'unpaid' },
  { id: 'tu016', studentId: 'hs001', studentName: 'Nguyễn Văn Minh', month: '2025-12', amount: 1500000, paymentDate: '2025-11-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu017', studentId: 'hs002', studentName: 'Trần Thị Lan', month: '2025-12', amount: 1500000, paymentDate: '2025-11-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu018', studentId: 'hs003', studentName: 'Lê Hoàng Nam', month: '2025-12', amount: 1500000, paymentDate: '2025-11-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu019', studentId: 'hs004', studentName: 'Phạm Thu Hà', month: '2025-12', amount: 1500000, paymentDate: '2025-11-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu020', studentId: 'hs005', studentName: 'Hoàng Đức Anh', month: '2025-12', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'unpaid' },

  // Học sinh 10A2
  { id: 'tu021', studentId: 'hs006', studentName: 'Vũ Công Hieu', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu022', studentId: 'hs007', studentName: 'Ngô Mai Phương', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu023', studentId: 'hs008', studentName: 'Đặng Minh Tuấn', month: '2025-09', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'partial' },
  { id: 'tu024', studentId: 'hs009', studentName: 'Bùi Thị Yến', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu025', studentId: 'hs010', studentName: 'Trương Thanh Thúy', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu026', studentId: 'hs006', studentName: 'Vũ Công Hieu', month: '2025-10', amount: 1500000, paymentDate: '2025-09-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu027', studentId: 'hs007', studentName: 'Ngô Mai Phương', month: '2025-10', amount: 1500000, paymentDate: '2025-09-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu028', studentId: 'hs008', studentName: 'Đặng Minh Tuấn', month: '2025-10', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'unpaid' },
  { id: 'tu029', studentId: 'hs009', studentName: 'Bùi Thị Yến', month: '2025-10', amount: 1500000, paymentDate: '2025-09-28', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu030', studentId: 'hs010', studentName: 'Trương Thanh Thúy', month: '2025-10', amount: 1500000, paymentDate: '2025-09-29', paymentMethod: 'Tiền mặt', status: 'paid' },

  // Học sinh 10A3
  { id: 'tu031', studentId: 'hs011', studentName: 'Nguyễn Thị Phương Linh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu032', studentId: 'hs012', studentName: 'Trần Đức Mạnh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu033', studentId: 'hs013', studentName: 'Lê Thị Hương Giang', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu034', studentId: 'hs014', studentName: 'Phạm Văn Tiến', month: '2025-09', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'unpaid' },
  { id: 'tu035', studentId: 'hs015', studentName: 'Hoàng Thị Mai', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Tiền mặt', status: 'paid' },

  // Học sinh 10A4
  { id: 'tu036', studentId: 'hs016', studentName: 'Vũ Thị Thu Hằng', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu037', studentId: 'hs017', studentName: 'Đặng Văn Quang', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu038', studentId: 'hs018', studentName: 'Bùi Minh Châu', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu039', studentId: 'hs019', studentName: 'Nguyễn Đình Khoa', month: '2025-09', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'partial' },
  { id: 'tu040', studentId: 'hs020', studentName: 'Trịnh Thị Thanh Thảo', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Tiền mặt', status: 'paid' },

  // Học sinh 10A5
  { id: 'tu041', studentId: 'hs021', studentName: 'Lý Văn Sang', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu042', studentId: 'hs022', studentName: 'Phan Thị Ngọc Trâm', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu043', studentId: 'hs023', studentName: 'Dương Minh Đức', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu044', studentId: 'hs024', studentName: 'Trần Anh Tuấn', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu045', studentId: 'hs025', studentName: 'Võ Thị Kim Oanh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },

  // Học sinh 10A6
  { id: 'tu046', studentId: 'hs026', studentName: 'Hồ Văn Phong', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu047', studentId: 'hs027', studentName: 'Nguyễn Thị Hồng Nhung', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu048', studentId: 'hs028', studentName: 'Lê Văn Hùng', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu049', studentId: 'hs029', studentName: 'Trương Minh Tuệ', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu050', studentId: 'hs030', studentName: 'Phạm Đình Phú', month: '2025-09', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'unpaid' },

  // Học sinh 11A1
  { id: 'tu051', studentId: 'hs031', studentName: 'Nguyễn Hoàng Long', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu052', studentId: 'hs032', studentName: 'Trần Thị Hạnh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu053', studentId: 'hs033', studentName: 'Lê Công Minh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu054', studentId: 'hs034', studentName: 'Phạm Thị Lan Phương', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu055', studentId: 'hs035', studentName: 'Hoàng Văn Đức', month: '2025-09', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'partial' },

  // Học sinh 11A2
  { id: 'tu056', studentId: 'hs036', studentName: 'Vũ Thị Thu Minh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu057', studentId: 'hs037', studentName: 'Đặng Văn Thắng', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu058', studentId: 'hs038', studentName: 'Bùi Thị Hồng Phượng', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu059', studentId: 'hs039', studentName: 'Nguyễn Đình Trung', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu060', studentId: 'hs040', studentName: 'Trịnh Thị Ngọc Ánh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },

  // Học sinh 11A3
  { id: 'tu061', studentId: 'hs041', studentName: 'Lý Văn Bảo', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu062', studentId: 'hs042', studentName: 'Phan Thị Mỹ Duyên', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu063', studentId: 'hs043', studentName: 'Dương Thị Ngọc Hà', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu064', studentId: 'hs044', studentName: 'Trần Văn Khải', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu065', studentId: 'hs045', studentName: 'Võ Thị Hồng Ngọc', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Tiền mặt', status: 'paid' },

  // Học sinh 11A4
  { id: 'tu066', studentId: 'hs046', studentName: 'Hồ Văn Trí', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu067', studentId: 'hs047', studentName: 'Nguyễn Thị Thanh Trang', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu068', studentId: 'hs048', studentName: 'Lê Văn Tâm', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu069', studentId: 'hs049', studentName: 'Trương Thị Phương Thảo', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu070', studentId: 'hs050', studentName: 'Phạm Đình Hoàng', month: '2025-09', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'partial' },

  // Học sinh 11A5
  { id: 'tu071', studentId: 'hs051', studentName: 'Nguyễn Thị Hải Yến', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu072', studentId: 'hs052', studentName: 'Trần Văn Nhân', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu073', studentId: 'hs053', studentName: 'Lê Thị Thu Hường', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu074', studentId: 'hs054', studentName: 'Phạm Văn Toàn', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu075', studentId: 'hs055', studentName: 'Hoàng Thị Thanh Thúy', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },

  // Học sinh 11A6
  { id: 'tu076', studentId: 'hs056', studentName: 'Vũ Đức Anh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu077', studentId: 'hs057', studentName: 'Đặng Ngọc Minh Châu', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu078', studentId: 'hs058', studentName: 'Bùi Văn Phong', month: '2025-09', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'unpaid' },
  { id: 'tu079', studentId: 'hs059', studentName: 'Nguyễn Thị Thanh Thủy', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu080', studentId: 'hs060', studentName: 'Trịnh Văn Quang', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },

  // Học sinh 12A1
  { id: 'tu081', studentId: 'hs061', studentName: 'Nguyễn Văn Minh Quân', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu082', studentId: 'hs062', studentName: 'Trần Thị Kim Anh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu083', studentId: 'hs063', studentName: 'Lê Đức Thịnh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu084', studentId: 'hs064', studentName: 'Phạm Thị Ngọc Hân', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu085', studentId: 'hs065', studentName: 'Hoàng Văn Nam', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu086', studentId: 'hs061', studentName: 'Nguyễn Văn Minh Quân', month: '2025-10', amount: 1500000, paymentDate: '2025-09-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu087', studentId: 'hs062', studentName: 'Trần Thị Kim Anh', month: '2025-10', amount: 1500000, paymentDate: '2025-09-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu088', studentId: 'hs063', studentName: 'Lê Đức Thịnh', month: '2025-10', amount: 1500000, paymentDate: '2025-09-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu089', studentId: 'hs064', studentName: 'Phạm Thị Ngọc Hân', month: '2025-10', amount: 1500000, paymentDate: '2025-09-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu090', studentId: 'hs065', studentName: 'Hoàng Văn Nam', month: '2025-10', amount: 1500000, paymentDate: '2025-09-29', paymentMethod: 'Chuyển khoản', status: 'paid' },

  // Học sinh 12A2
  { id: 'tu091', studentId: 'hs066', studentName: 'Võ Thị Thu Trang', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu092', studentId: 'hs067', studentName: 'Đặng Văn Hải', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu093', studentId: 'hs068', studentName: 'Bùi Thị Hương Giang', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu094', studentId: 'hs069', studentName: 'Nguyễn Đình Kiên', month: '2025-09', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'partial' },
  { id: 'tu095', studentId: 'hs070', studentName: 'Trịnh Ngọc Diệp', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Tiền mặt', status: 'paid' },

  // Học sinh 12A3
  { id: 'tu096', studentId: 'hs071', studentName: 'Lý Văn Duy', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu097', studentId: 'hs072', studentName: 'Phan Thị Thanh Hà', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu098', studentId: 'hs073', studentName: 'Dương Văn Thông', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu099', studentId: 'hs074', studentName: 'Trần Thị Minh Châu', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu100', studentId: 'hs075', studentName: 'Vũ Đình Phú', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Tiền mặt', status: 'paid' },

  // Học sinh 12A4
  { id: 'tu101', studentId: 'hs076', studentName: 'Nguyễn Thị Thu Hà', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu102', studentId: 'hs077', studentName: 'Trần Văn Sỹ', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu103', studentId: 'hs078', studentName: 'Lê Thị Phương Thảo', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu104', studentId: 'hs079', studentName: 'Phạm Đức Minh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu105', studentId: 'hs080', studentName: 'Hoàng Thị Lan Anh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },

  // Học sinh 12A5
  { id: 'tu106', studentId: 'hs081', studentName: 'Vũ Thị Thanh Mai', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu107', studentId: 'hs082', studentName: 'Đặng Văn Hùng', month: '2025-09', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'partial' },
  { id: 'tu108', studentId: 'hs083', studentName: 'Bùi Ngọc Hân', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu109', studentId: 'hs084', studentName: 'Nguyễn Văn Thành', month: '2025-09', amount: 1500000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu110', studentId: 'hs085', studentName: 'Trịnh Thị Mỹ Linh', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },

  // Học sinh 12A6
  { id: 'tu111', studentId: 'hs086', studentName: 'Lý Thị Thu Hương', month: '2025-09', amount: 1500000, paymentDate: '2025-08-25', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu112', studentId: 'hs087', studentName: 'Phạm Văn Trung', month: '2025-09', amount: 1500000, paymentDate: '2025-08-26', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu113', studentId: 'hs088', studentName: 'Hoàng Ngọc Lan', month: '2025-09', amount: 1500000, paymentDate: '2025-08-27', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu114', studentId: 'hs089', studentName: 'Võ Đình Toàn', month: '2025-09', amount: 1500000, paymentDate: null, paymentMethod: null, status: 'unpaid' },
  { id: 'tu115', studentId: 'hs090', studentName: 'Nguyễn Thị Thu Thảo', month: '2025-09', amount: 1500000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },

  // Học sinh bổ túc
  { id: 'tu116', studentId: 'hs091', studentName: 'Trần Văn Lâm', month: '2025-09', amount: 1200000, paymentDate: '2025-08-25', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu117', studentId: 'hs092', studentName: 'Lê Thị Hồng Nga', month: '2025-09', amount: 1200000, paymentDate: '2025-08-26', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu118', studentId: 'hs093', studentName: 'Phạm Đình Thắng', month: '2025-09', amount: 1200000, paymentDate: null, paymentMethod: null, status: 'partial' },
  { id: 'tu119', studentId: 'hs094', studentName: 'Hoàng Thị Kim Oanh', month: '2025-09', amount: 1200000, paymentDate: '2025-08-28', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu120', studentId: 'hs095', studentName: 'Vũ Ngọc Minh', month: '2025-09', amount: 1200000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu121', studentId: 'hs096', studentName: 'Đặng Thị Thanh Hà', month: '2025-09', amount: 1200000, paymentDate: '2025-08-25', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu122', studentId: 'hs097', studentName: 'Bùi Văn Tiến', month: '2025-09', amount: 1200000, paymentDate: '2025-08-26', paymentMethod: 'Chuyển khoản', status: 'paid' },
  { id: 'tu123', studentId: 'hs098', studentName: 'Nguyễn Thị Phương Loan', month: '2025-09', amount: 1200000, paymentDate: '2025-08-27', paymentMethod: 'Tiền mặt', status: 'paid' },
  { id: 'tu124', studentId: 'hs099', studentName: 'Trịnh Văn Đạt', month: '2025-09', amount: 1200000, paymentDate: null, paymentMethod: null, status: 'partial' },
  { id: 'tu125', studentId: 'hs100', studentName: 'Lê Thị Thu Hồng', month: '2025-09', amount: 1200000, paymentDate: '2025-08-29', paymentMethod: 'Chuyển khoản', status: 'paid' },
];

export default mockTuition;
