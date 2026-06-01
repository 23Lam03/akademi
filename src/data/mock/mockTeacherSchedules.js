// mockTeacherSchedules.js - Lịch giáo viên
// Fields: id, teacherId, scheduleId, date, period, subjectId, classId, roomId, type ('teaching' | 'meeting' | 'event')

export const mockTeacherSchedules = [
  // GV001 - Nguyễn Thị Mai (Toán)
  { id: 'ts001', teacherId: 'gv001', teacherName: 'Nguyễn Thị Mai', scheduleId: 'sc001', date: '2025-11-10', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a1', className: '10A1', roomId: '101', type: 'teaching' },
  { id: 'ts002', teacherId: 'gv001', teacherName: 'Nguyễn Thị Mai', scheduleId: 'sc008', date: '2025-11-11', period: 2, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a1', className: '10A1', roomId: '101', type: 'teaching' },
  { id: 'ts003', teacherId: 'gv001', teacherName: 'Nguyễn Thị Mai', scheduleId: 'sc013', date: '2025-11-12', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a1', className: '10A1', roomId: '101', type: 'teaching' },
  { id: 'ts004', teacherId: 'gv001', teacherName: 'Nguyễn Thị Mai', scheduleId: 'sc020', date: '2025-11-13', period: 2, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a1', className: '10A1', roomId: '101', type: 'teaching' },
  { id: 'ts005', teacherId: 'gv001', teacherName: 'Nguyễn Thị Mai', scheduleId: 'sc025', date: '2025-11-14', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a1', className: '10A1', roomId: '101', type: 'teaching' },
  { id: 'ts006', teacherId: 'gv001', teacherName: 'Nguyễn Thị Mai', scheduleId: 'sc061', date: '2025-11-10', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop12a1', className: '12A1', roomId: '301', type: 'teaching' },
  { id: 'ts007', teacherId: 'gv001', teacherName: 'Nguyễn Thị Mai', scheduleId: 'sc068', date: '2025-11-11', period: 2, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop12a1', className: '12A1', roomId: '301', type: 'teaching' },
  { id: 'ts008', teacherId: 'gv001', teacherName: 'Nguyễn Thị Mai', scheduleId: 'sc073', date: '2025-11-12', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop12a1', className: '12A1', roomId: '301', type: 'teaching' },
  { id: 'ts009', teacherId: 'gv001', teacherName: 'Nguyễn Thị Mai', scheduleId: 'mt001', date: '2025-11-20', period: null, subjectId: null, subjectName: 'Họp Ban giám hiệu', classId: null, className: null, roomId: 'PHG01', type: 'meeting' },
  { id: 'ts010', teacherId: 'gv001', teacherName: 'Nguyễn Thị Mai', scheduleId: 'ev008', date: '2025-11-15', period: null, subjectId: null, subjectName: 'Coi thi giữa kỳ', classId: null, className: null, roomId: 'HT01', type: 'event' },

  // GV002 - Trần Văn Hùng (Toán)
  { id: 'ts011', teacherId: 'gv002', teacherName: 'Trần Văn Hùng', scheduleId: 'sc031', date: '2025-11-10', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop11a1', className: '11A1', roomId: '201', type: 'teaching' },
  { id: 'ts012', teacherId: 'gv002', teacherName: 'Trần Văn Hùng', scheduleId: 'sc038', date: '2025-11-11', period: 2, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop11a1', className: '11A1', roomId: '201', type: 'teaching' },
  { id: 'ts013', teacherId: 'gv002', teacherName: 'Trần Văn Hùng', scheduleId: 'sc043', date: '2025-11-12', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop11a1', className: '11A1', roomId: '201', type: 'teaching' },
  { id: 'ts014', teacherId: 'gv002', teacherName: 'Trần Văn Hùng', scheduleId: 'sc050', date: '2025-11-13', period: 2, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop11a1', className: '11A1', roomId: '201', type: 'teaching' },
  { id: 'ts015', teacherId: 'gv002', teacherName: 'Trần Văn Hùng', scheduleId: 'sc055', date: '2025-11-14', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop11a1', className: '11A1', roomId: '201', type: 'teaching' },
  { id: 'ts016', teacherId: 'gv002', teacherName: 'Trần Văn Hùng', scheduleId: 'sc091', date: '2025-11-10', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a2', className: '10A2', roomId: '102', type: 'teaching' },
  { id: 'ts017', teacherId: 'gv002', teacherName: 'Trần Văn Hùng', scheduleId: 'sc098', date: '2025-11-11', period: 2, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a2', className: '10A2', roomId: '102', type: 'teaching' },

  // GV005 - Hoàng Thị Lan (Ngữ văn)
  { id: 'ts018', teacherId: 'gv005', teacherName: 'Hoàng Thị Lan', scheduleId: 'sc003', date: '2025-11-10', period: 3, subjectId: 'van', subjectName: 'Ngữ văn', classId: 'lop10a1', className: '10A1', roomId: '101', type: 'teaching' },
  { id: 'ts019', teacherId: 'gv005', teacherName: 'Hoàng Thị Lan', scheduleId: 'sc007', date: '2025-11-11', period: 1, subjectId: 'van', subjectName: 'Ngữ văn', classId: 'lop10a1', className: '10A1', roomId: '101', type: 'teaching' },
  { id: 'ts020', teacherId: 'gv005', teacherName: 'Hoàng Thị Lan', scheduleId: 'sc018', date: '2025-11-12', period: 6, subjectId: 'van', subjectName: 'Ngữ văn', classId: 'lop10a1', className: '10A1', roomId: '101', type: 'teaching' },
  { id: 'ts021', teacherId: 'gv005', teacherName: 'Hoàng Thị Lan', scheduleId: 'sc026', date: '2025-11-14', period: 2, subjectId: 'van', subjectName: 'Ngữ văn', classId: 'lop10a1', className: '10A1', roomId: '101', type: 'teaching' },
  { id: 'ts022', teacherId: 'gv005', teacherName: 'Hoàng Thị Lan', scheduleId: 'ev005', date: '2025-11-20', period: null, subjectId: null, subjectName: 'Ngày Nhà giáo VN', classId: null, className: null, roomId: 'HT01', type: 'event' },

  // GV008 - Bùi Công Tâm (Tiếng Anh)
  { id: 'ts023', teacherId: 'gv008', teacherName: 'Bùi Công Tâm', scheduleId: 'sc004', date: '2025-11-10', period: 4, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop10a1', className: '10A1', roomId: '105', type: 'teaching' },
  { id: 'ts024', teacherId: 'gv008', teacherName: 'Bùi Công Tâm', scheduleId: 'sc011', date: '2025-11-11', period: 5, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop10a1', className: '10A1', roomId: '105', type: 'teaching' },
  { id: 'ts025', teacherId: 'gv008', teacherName: 'Bùi Công Tâm', scheduleId: 'sc021', date: '2025-11-13', period: 3, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop10a1', className: '10A1', roomId: '105', type: 'teaching' },
  { id: 'ts026', teacherId: 'gv008', teacherName: 'Bùi Công Tâm', scheduleId: 'sc094', date: '2025-11-10', period: 4, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop10a2', className: '10A2', roomId: '105', type: 'teaching' },
  { id: 'ts027', teacherId: 'gv008', teacherName: 'Bùi Công Tâm', scheduleId: 'sc101', date: '2025-11-11', period: 5, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop10a2', className: '10A2', roomId: '105', type: 'teaching' },
  { id: 'ts028', teacherId: 'gv008', teacherName: 'Bùi Công Tâm', scheduleId: 'sc111', date: '2025-11-13', period: 3, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop10a2', className: '10A2', roomId: '105', type: 'teaching' },
  { id: 'ts029', teacherId: 'gv008', teacherName: 'Bùi Công Tâm', scheduleId: 'ev014', date: '2025-12-12', period: null, subjectId: null, subjectName: 'Giao lưu tiếng Anh', classId: null, className: null, roomId: 'HT02', type: 'event' },

  // GV011 - Lê Thị Chi (Vật lý)
  { id: 'ts030', teacherId: 'gv011', teacherName: 'Lê Thị Chi', scheduleId: 'sc002', date: '2025-11-10', period: 2, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop10a1', className: '10A1', roomId: '102', type: 'teaching' },
  { id: 'ts031', teacherId: 'gv011', teacherName: 'Lê Thị Chi', scheduleId: 'sc014', date: '2025-11-12', period: 2, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop10a1', className: '10A1', roomId: '102', type: 'teaching' },
  { id: 'ts032', teacherId: 'gv011', teacherName: 'Lê Thị Chi', scheduleId: 'sc022', date: '2025-11-13', period: 4, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop10a1', className: '10A1', roomId: '102', type: 'teaching' },
  { id: 'ts033', teacherId: 'gv011', teacherName: 'Lê Thị Chi', scheduleId: 'sc032', date: '2025-11-10', period: 2, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop11a1', className: '11A1', roomId: '102', type: 'teaching' },
  { id: 'ts034', teacherId: 'gv011', teacherName: 'Lê Thị Chi', scheduleId: 'sc039', date: '2025-11-11', period: 3, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop11a1', className: '11A1', roomId: '102', type: 'teaching' },
  { id: 'ts035', teacherId: 'gv011', teacherName: 'Lê Thị Chi', scheduleId: 'sc049', date: '2025-11-13', period: 1, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop11a1', className: '11A1', roomId: '102', type: 'teaching' },

  // GV014 - Phạm Văn Dũng (Hóa học)
  { id: 'ts036', teacherId: 'gv014', teacherName: 'Phạm Văn Dũng', scheduleId: 'sc005', date: '2025-11-10', period: 5, subjectId: 'hoa', subjectName: 'Hóa học', classId: 'lop10a1', className: '10A1', roomId: '303', type: 'teaching' },
  { id: 'ts037', teacherId: 'gv014', teacherName: 'Phạm Văn Dũng', scheduleId: 'sc015', date: '2025-11-12', period: 3, subjectId: 'hoa', subjectName: 'Hóa học', classId: 'lop10a1', className: '10A1', roomId: '303', type: 'teaching' },
  { id: 'ts038', teacherId: 'gv014', teacherName: 'Phạm Văn Dũng', scheduleId: 'sc023', date: '2025-11-13', period: 5, subjectId: 'hoa', subjectName: 'Hóa học', classId: 'lop10a1', className: '10A1', roomId: '303', type: 'teaching' },
  { id: 'ts039', teacherId: 'gv014', teacherName: 'Phạm Văn Dũng', scheduleId: 'sc035', date: '2025-11-10', period: 5, subjectId: 'hoa', subjectName: 'Hóa học', classId: 'lop11a1', className: '11A1', roomId: '303', type: 'teaching' },
  { id: 'ts040', teacherId: 'gv014', teacherName: 'Phạm Văn Dũng', scheduleId: 'sc042', date: '2025-11-11', period: 6, subjectId: 'hoa', subjectName: 'Hóa học', classId: 'lop11a1', className: '11A1', roomId: '303', type: 'teaching' },
];

export default mockTeacherSchedules;
