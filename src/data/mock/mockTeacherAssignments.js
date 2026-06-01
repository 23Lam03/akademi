// mockTeacherAssignments.js - 50+ assignment records
// Relationships: linked to teachers (teacherId), classes (classId), subjects (subjectId)

export const mockTeacherAssignments = [
  // gv001 - Nguyễn Thị Mai - Toán
  { id: 'ta001', teacherId: 'gv001', classId: 'lop10a1', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: 'Lớp chuyên Toán' },
  { id: 'ta002', teacherId: 'gv001', classId: 'lop10a5', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta003', teacherId: 'gv001', classId: 'lop12a1', subjectId: 'toanchuyen', academicYear: '2025-2026', semester: 1, periodsPerWeek: 6, status: 'active', notes: 'Lớp chuyên Toán - Olympic' },
  { id: 'ta004', teacherId: 'gv001', classId: 'lop12a2', subjectId: 'toan', academicYear: '2025-2026', semester: 2, periodsPerWeek: 5, status: 'pending', notes: '' },

  // gv002 - Trần Văn Hùng - Toán
  { id: 'ta005', teacherId: 'gv002', classId: 'lop10a2', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta006', teacherId: 'gv002', classId: 'lop10a6', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta007', teacherId: 'gv002', classId: 'lop11a1', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta008', teacherId: 'gv002', classId: 'lop12a3', subjectId: 'toan', academicYear: '2024-2025', semester: 2, periodsPerWeek: 5, status: 'completed', notes: 'Lớp 12 chuyên' },

  // gv003 - Lê Thu Hương - Toán
  { id: 'ta009', teacherId: 'gv003', classId: 'lop10a3', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta010', teacherId: 'gv003', classId: 'lop11a3', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta011', teacherId: 'gv003', classId: 'lop11a4', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },

  // gv004 - Phạm Đình Khoa - Toán
  { id: 'ta012', teacherId: 'gv004', classId: 'lop10a4', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta013', teacherId: 'gv004', classId: 'lop12a4', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta014', teacherId: 'gv004', classId: 'lopbotuc1', subjectId: 'toan', academicYear: '2025-2026', semester: 1, periodsPerWeek: 3, status: 'active', notes: 'Lớp bổ túc' },

  // gv005 - Hoàng Thị Lan - Ngữ văn
  { id: 'ta015', teacherId: 'gv005', classId: 'lop10a5', subjectId: 'van', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta016', teacherId: 'gv005', classId: 'lop11a5', subjectId: 'van', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta017', teacherId: 'gv005', classId: 'lop12a5', subjectId: 'van', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta018', teacherId: 'gv005', classId: 'lopbotuc1', subjectId: 'van', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },

  // gv006 - Vũ Minh Đức - Ngữ văn
  { id: 'ta019', teacherId: 'gv006', classId: 'lop10a6', subjectId: 'van', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta020', teacherId: 'gv006', classId: 'lop11a6', subjectId: 'van', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta021', teacherId: 'gv006', classId: 'lop12a6', subjectId: 'van', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },

  // gv007 - Đặng Thị Phương - Ngữ văn
  { id: 'ta022', teacherId: 'gv007', classId: 'lop10a1', subjectId: 'van', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta023', teacherId: 'gv007', classId: 'lop10a2', subjectId: 'van', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta024', teacherId: 'gv007', classId: 'lop11a2', subjectId: 'van', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },

  // gv008 - Bùi Công Tâm - Tiếng Anh
  { id: 'ta025', teacherId: 'gv008', classId: 'lop10a1', subjectId: 'anh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta026', teacherId: 'gv008', classId: 'lop10a2', subjectId: 'anhso', academicYear: '2025-2026', semester: 1, periodsPerWeek: 3, status: 'active', notes: 'Lớp chuyên Anh' },
  { id: 'ta027', teacherId: 'gv008', classId: 'lop11a1', subjectId: 'anh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta028', teacherId: 'gv008', classId: 'lop12a1', subjectId: 'anhso', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: 'Lớp chuyên Anh - IELTS' },

  // gv009 - Nguyễn Văn An - Tiếng Anh
  { id: 'ta029', teacherId: 'gv009', classId: 'lop10a3', subjectId: 'anh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta030', teacherId: 'gv009', classId: 'lop10a4', subjectId: 'anh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta031', teacherId: 'gv009', classId: 'lop11a2', subjectId: 'anh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta032', teacherId: 'gv009', classId: 'lop12a2', subjectId: 'anh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },

  // gv010 - Trần Thị Bình - Tiếng Anh
  { id: 'ta033', teacherId: 'gv010', classId: 'lop10a5', subjectId: 'anh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta034', teacherId: 'gv010', classId: 'lop10a6', subjectId: 'anh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta035', teacherId: 'gv010', classId: 'lop11a3', subjectId: 'anh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },

  // gv011 - Lê Thị Chi - Vật lý
  { id: 'ta036', teacherId: 'gv011', classId: 'lop10a1', subjectId: 'ly', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta037', teacherId: 'gv011', classId: 'lop11a1', subjectId: 'ly', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta038', teacherId: 'gv011', classId: 'lop12a1', subjectId: 'vatlychuyen', academicYear: '2025-2026', semester: 1, periodsPerWeek: 6, status: 'active', notes: 'Lớp chuyên Lý' },

  // gv012 - Hoàng Đình Cường - Vật lý
  { id: 'ta039', teacherId: 'gv012', classId: 'lop10a2', subjectId: 'ly', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta040', teacherId: 'gv012', classId: 'lop11a2', subjectId: 'ly', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta041', teacherId: 'gv012', classId: 'lop12a3', subjectId: 'ly', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },

  // gv013 - Võ Thị Dung - Vật lý
  { id: 'ta042', teacherId: 'gv013', classId: 'lop10a3', subjectId: 'ly', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta043', teacherId: 'gv013', classId: 'lop11a4', subjectId: 'ly', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta044', teacherId: 'gv013', classId: 'lopbotuc2', subjectId: 'ly', academicYear: '2025-2026', semester: 1, periodsPerWeek: 3, status: 'active', notes: '' },

  // gv014 - Phạm Văn Dũng - Hóa học
  { id: 'ta045', teacherId: 'gv014', classId: 'lop10a1', subjectId: 'hoa', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta046', teacherId: 'gv014', classId: 'lop11a1', subjectId: 'hoa', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },
  { id: 'ta047', teacherId: 'gv014', classId: 'lop12a4', subjectId: 'hoa', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },

  // gv015 - Trịnh Thị Hương - Hóa học
  { id: 'ta048', teacherId: 'gv015', classId: 'lop10a4', subjectId: 'hoa', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta049', teacherId: 'gv015', classId: 'lop11a5', subjectId: 'hoa', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta050', teacherId: 'gv015', classId: 'lop12a5', subjectId: 'hoa', academicYear: '2025-2026', semester: 1, periodsPerWeek: 5, status: 'active', notes: '' },

  // gv016 - Nguyễn Thị Hoa - Hóa học
  { id: 'ta051', teacherId: 'gv016', classId: 'lop10a5', subjectId: 'hoa', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta052', teacherId: 'gv016', classId: 'lop11a6', subjectId: 'hoa', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta053', teacherId: 'gv016', classId: 'lopbotuc1', subjectId: 'hoa', academicYear: '2025-2026', semester: 1, periodsPerWeek: 3, status: 'active', notes: '' },

  // gv017 - Lý Văn Minh - Sinh học
  { id: 'ta054', teacherId: 'gv017', classId: 'lop10a2', subjectId: 'sinh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 3, status: 'active', notes: '' },
  { id: 'ta055', teacherId: 'gv017', classId: 'lop11a3', subjectId: 'sinh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta056', teacherId: 'gv017', classId: 'lop12a6', subjectId: 'sinh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },

  // gv018 - Phan Thị Thu - Sinh học
  { id: 'ta057', teacherId: 'gv018', classId: 'lop10a6', subjectId: 'sinh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 3, status: 'active', notes: '' },
  { id: 'ta058', teacherId: 'gv018', classId: 'lop11a4', subjectId: 'sinh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta059', teacherId: 'gv018', classId: 'lopbotuc2', subjectId: 'sinh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 3, status: 'active', notes: '' },

  // gv019 - Đặng Văn Sang - Sinh học
  { id: 'ta060', teacherId: 'gv019', classId: 'lop10a3', subjectId: 'sinh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 3, status: 'active', notes: '' },
  { id: 'ta061', teacherId: 'gv019', classId: 'lop11a5', subjectId: 'sinh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },
  { id: 'ta062', teacherId: 'gv019', classId: 'lop12a1', subjectId: 'sinh', academicYear: '2025-2026', semester: 1, periodsPerWeek: 4, status: 'active', notes: '' },

  // gv020 - Bùi Thị Yến - Lịch sử
  { id: 'ta063', teacherId: 'gv020', classId: 'lop10a1', subjectId: 'su', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta064', teacherId: 'gv020', classId: 'lop11a1', subjectId: 'su', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta065', teacherId: 'gv020', classId: 'lop12a2', subjectId: 'su', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },

  // gv021 - Nguyễn Đức Thắng - Lịch sử
  { id: 'ta066', teacherId: 'gv021', classId: 'lop10a4', subjectId: 'su', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta067', teacherId: 'gv021', classId: 'lop11a3', subjectId: 'su', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta068', teacherId: 'gv021', classId: 'lop12a3', subjectId: 'su', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },

  // gv022 - Trần Thị Hà - Địa lý
  { id: 'ta069', teacherId: 'gv022', classId: 'lop10a2', subjectId: 'dia', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta070', teacherId: 'gv022', classId: 'lop11a2', subjectId: 'dia', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta071', teacherId: 'gv022', classId: 'lop12a4', subjectId: 'dia', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },

  // gv023 - Lê Văn Phong - Địa lý
  { id: 'ta072', teacherId: 'gv023', classId: 'lop10a5', subjectId: 'dia', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta073', teacherId: 'gv023', classId: 'lop11a6', subjectId: 'dia', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta074', teacherId: 'gv023', classId: 'lopbotuc1', subjectId: 'dia', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },

  // gv024 - Võ Minh Tuấn - GDCD
  { id: 'ta075', teacherId: 'gv024', classId: 'lop10a3', subjectId: 'gdcd', academicYear: '2025-2026', semester: 1, periodsPerWeek: 1, status: 'active', notes: '' },
  { id: 'ta076', teacherId: 'gv024', classId: 'lop11a4', subjectId: 'gdcd', academicYear: '2025-2026', semester: 1, periodsPerWeek: 1, status: 'active', notes: '' },
  { id: 'ta077', teacherId: 'gv024', classId: 'lop12a5', subjectId: 'gdcd', academicYear: '2025-2026', semester: 1, periodsPerWeek: 1, status: 'active', notes: '' },

  // gv025 - Đặng Thị Lan - GDCD
  { id: 'ta078', teacherId: 'gv025', classId: 'lop10a6', subjectId: 'gdcd', academicYear: '2025-2026', semester: 1, periodsPerWeek: 1, status: 'active', notes: '' },
  { id: 'ta079', teacherId: 'gv025', classId: 'lop11a5', subjectId: 'gdcd', academicYear: '2025-2026', semester: 1, periodsPerWeek: 1, status: 'active', notes: '' },
  { id: 'ta080', teacherId: 'gv025', classId: 'lop12a6', subjectId: 'gdcd', academicYear: '2025-2026', semester: 1, periodsPerWeek: 1, status: 'active', notes: '' },

  // gv026 - Phạm Hồng Sơn - Tin học
  { id: 'ta081', teacherId: 'gv026', classId: 'lop10a1', subjectId: 'tin', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta082', teacherId: 'gv026', classId: 'lop10a2', subjectId: 'tinhocnangcao', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: 'Lớp Tin học nâng cao' },
  { id: 'ta083', teacherId: 'gv026', classId: 'lop11a1', subjectId: 'tin', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta084', teacherId: 'gv026', classId: 'lop12a1', subjectId: 'tin', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },

  // gv027 - Trịnh Thu Hương - Tin học
  { id: 'ta085', teacherId: 'gv027', classId: 'lop10a4', subjectId: 'tin', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta086', teacherId: 'gv027', classId: 'lop11a3', subjectId: 'tin', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta087', teacherId: 'gv027', classId: 'lop12a2', subjectId: 'tin', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },

  // gv028 - Nguyễn Văn Hùng - Thể dục
  { id: 'ta088', teacherId: 'gv028', classId: 'lop10a1', subjectId: 'td', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta089', teacherId: 'gv028', classId: 'lop10a2', subjectId: 'td', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta090', teacherId: 'gv028', classId: 'lop11a1', subjectId: 'td', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta091', teacherId: 'gv028', classId: 'lop12a1', subjectId: 'td', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },

  // gv029 - Lê Thị Hà My - Thể dục
  { id: 'ta092', teacherId: 'gv029', classId: 'lop10a3', subjectId: 'td', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta093', teacherId: 'gv029', classId: 'lop10a5', subjectId: 'td', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },
  { id: 'ta094', teacherId: 'gv029', classId: 'lop11a2', subjectId: 'td', academicYear: '2025-2026', semester: 1, periodsPerWeek: 2, status: 'active', notes: '' },

  // gv030 - Bùi Minh Châu - Âm nhạc
  { id: 'ta095', teacherId: 'gv030', classId: 'lop10a1', subjectId: 'amnhac', academicYear: '2025-2026', semester: 1, periodsPerWeek: 1, status: 'active', notes: '' },
  { id: 'ta096', teacherId: 'gv030', classId: 'lop10a4', subjectId: 'amnhac', academicYear: '2025-2026', semester: 1, periodsPerWeek: 1, status: 'active', notes: '' },
  { id: 'ta097', teacherId: 'gv030', classId: 'lop11a3', subjectId: 'amnhac', academicYear: '2025-2026', semester: 1, periodsPerWeek: 1, status: 'active', notes: '' },
];

export default mockTeacherAssignments;
