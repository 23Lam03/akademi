// mockScholarships.js - Mock scholarship data
// 30+ scholarship records

export const mockScholarships = [
  // Academic Excellence Scholarships
  { id: 'sch001', name: 'Học bổng xuất sắc khối 10', type: 'excellent', value: 2500000, studentId: 'hs011', academicYear: '2025-2026', semester: 1, criteria: 'Điểm trung bình >= 9.0', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch002', name: 'Học bổng xuất sắc khối 10', type: 'excellent', value: 3000000, studentId: 'hs016', academicYear: '2025-2026', semester: 1, criteria: 'Điểm trung bình >= 9.2', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch003', name: 'Học bổng xuất sắc khối 10', type: 'excellent', value: 3000000, studentId: 'hs027', academicYear: '2025-2026', semester: 1, criteria: 'Điểm trung bình >= 9.4', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch004', name: 'Học bổng xuất sắc khối 11', type: 'excellent', value: 2000000, studentId: 'hs032', academicYear: '2025-2026', semester: 1, criteria: 'Điểm trung bình >= 9.1', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch005', name: 'Học bổng xuất sắc khối 11', type: 'excellent', value: 2500000, studentId: 'hs038', academicYear: '2025-2026', semester: 1, criteria: 'Điểm trung bình >= 9.0', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch006', name: 'Học bổng xuất sắc khối 11', type: 'excellent', value: 2500000, studentId: 'hs049', academicYear: '2025-2026', semester: 1, criteria: 'Điểm trung bình >= 9.3', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch007', name: 'Học bổng xuất sắc khối 11', type: 'excellent', value: 2500000, studentId: 'hs047', academicYear: '2025-2026', semester: 1, criteria: 'Điểm trung bình >= 8.5', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch008', name: 'Học bổng xuất sắc khối 12', type: 'excellent', value: 3000000, studentId: 'hs062', academicYear: '2025-2026', semester: 1, criteria: 'Điểm trung bình >= 9.5', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch009', name: 'Học bổng xuất sắc khối 12', type: 'excellent', value: 2500000, studentId: 'hs074', academicYear: '2025-2026', semester: 1, criteria: 'Điểm trung bình >= 9.4', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch010', name: 'Học bổng xuất sắc khối 10', type: 'excellent', value: 2000000, studentId: 'hs002', academicYear: '2025-2026', semester: 1, criteria: 'Điểm trung bình >= 9.1', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },

  // Talent Scholarships
  { id: 'sch011', name: 'Học bổng tài năng Toán học', type: 'talent', value: 3000000, studentId: 'hs005', academicYear: '2025-2026', semester: 1, criteria: 'Giải nhì Olympic Toán cấp tỉnh', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch012', name: 'Học bổng tài năng Vật lý', type: 'talent', value: 2500000, studentId: 'hs042', academicYear: '2025-2026', semester: 1, criteria: 'Giải ba Olympic Vật lý cấp trường', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch013', name: 'Học bổng tài năng Tiếng Anh', type: 'talent', value: 2000000, studentId: 'hs022', academicYear: '2025-2026', semester: 1, criteria: 'IELTS 7.5', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch014', name: 'Học bổng tài năng Tin học', type: 'talent', value: 3500000, studentId: 'hs061', academicYear: '2025-2026', semester: 1, criteria: 'Giải nhất Tin học cấp thành phố', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch015', name: 'Học bổng tài năng Hóa học', type: 'talent', value: 2500000, studentId: 'hs027', academicYear: '2025-2026', semester: 1, criteria: 'Giải khuyến khích Hóa học quốc gia', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch016', name: 'Học bổng tài năng Văn học', type: 'talent', value: 2000000, studentId: 'hs066', academicYear: '2025-2026', semester: 1, criteria: 'Giải nhất thi văn nghệ cấp trường', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch017', name: 'Học bổng tài năng Nghệ thuật', type: 'talent', value: 2500000, studentId: 'hs072', academicYear: '2025-2026', semester: 1, criteria: 'Đạt giải cao trong cuộc thi hội họa', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch018', name: 'Học bổng tài năng Thể thao', type: 'talent', value: 3000000, studentId: 'hs065', academicYear: '2025-2026', semester: 1, criteria: 'Vô địch cờ vua cấp trường', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },

  // Needy Scholarships
  { id: 'sch019', name: 'Học bổng hỗ trợ khó khăn', type: 'needy', value: 5000000, studentId: 'hs035', academicYear: '2025-2026', semester: 1, criteria: 'Hoàn cảnh gia đình khó khăn, điểm trung bình >= 6.5', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch020', name: 'Học bổng hỗ trợ khó khăn', type: 'needy', value: 4000000, studentId: 'hs058', academicYear: '2025-2026', semester: 1, criteria: 'Gia đình có hoàn cảnh đặc biệt', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch021', name: 'Học bổng hỗ trợ khó khăn', type: 'needy', value: 5000000, studentId: 'hs069', academicYear: '2025-2026', semester: 1, criteria: 'Gia đình thuộc diện hộ nghèo', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch022', name: 'Học bổng hỗ trợ khó khăn', type: 'needy', value: 3000000, studentId: 'hs082', academicYear: '2025-2026', semester: 1, criteria: 'Cha mẹ là công nhân, điểm >= 6.5', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch023', name: 'Học bổng hỗ trợ khó khăn', type: 'needy', value: 4000000, studentId: 'hs093', academicYear: '2025-2026', semester: 1, criteria: 'Mồ côi cha, hoàn cảnh khó khăn', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch024', name: 'Học bổng hỗ trợ khó khăn', type: 'needy', value: 3500000, studentId: 'hs099', academicYear: '2025-2026', semester: 1, criteria: 'Gia đình có 3 con đang học', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },
  { id: 'sch025', name: 'Học bổng hỗ trợ khó khăn', type: 'needy', value: 4500000, studentId: 'hs097', academicYear: '2025-2026', semester: 1, criteria: 'Vùng sâu vùng xa, có thành tích tốt', status: 'active', startDate: '2025-09-01', endDate: '2026-06-30', createdAt: '2025-09-01' },

  // Expired/Cancelled Scholarships
  { id: 'sch026', name: 'Học bổng xuất sắc 2024', type: 'excellent', value: 2000000, studentId: 'hs001', academicYear: '2024-2025', semester: 2, criteria: 'Điểm trung bình >= 8.5', status: 'expired', startDate: '2024-09-01', endDate: '2025-06-30', createdAt: '2024-09-01' },
  { id: 'sch027', name: 'Học bổng tài năng 2024', type: 'talent', value: 2500000, studentId: 'hs005', academicYear: '2024-2025', semester: 2, criteria: 'Giải ba Olympic Toán', status: 'expired', startDate: '2024-09-01', endDate: '2025-06-30', createdAt: '2024-09-01' },
  { id: 'sch028', name: 'Học bổng hỗ trợ 2024', type: 'needy', value: 3000000, studentId: 'hs008', academicYear: '2024-2025', semester: 2, criteria: 'Hoàn cảnh khó khăn', status: 'cancelled', startDate: '2024-09-01', endDate: '2025-06-30', createdAt: '2024-09-01' },
  { id: 'sch029', name: 'Học bổng xuất sắc 2024', type: 'excellent', value: 2500000, studentId: 'hs016', academicYear: '2024-2025', semester: 1, criteria: 'Điểm trung bình >= 9.2', status: 'expired', startDate: '2024-09-01', endDate: '2025-06-30', createdAt: '2024-09-01' },
  { id: 'sch030', name: 'Học bổng tài năng 2024', type: 'talent', value: 2000000, studentId: 'hs022', academicYear: '2024-2025', semester: 1, criteria: 'IELTS 7.0', status: 'expired', startDate: '2024-09-01', endDate: '2025-06-30', createdAt: '2024-09-01' },
];

export const scholarshipTypes = {
  excellent: { label: 'Học bổng xuất sắc', color: 'gold' },
  talent: { label: 'Học bổng tài năng', color: 'purple' },
  needy: { label: 'Học bổng hoàn cảnh', color: 'pink' },
};

export default mockScholarships;
