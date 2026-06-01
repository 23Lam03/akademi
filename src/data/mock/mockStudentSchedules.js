// mockStudentSchedules.js - Lịch học sinh
// Fields: id, studentId, scheduleId, date, period, subjectId, classId, roomId

export const mockStudentSchedules = [
  // Học sinh lớp 10A1 - Ngày Thứ 2
  { id: 'ss001', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc001', date: '2025-11-10', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a1', className: '10A1', roomId: '101' },
  { id: 'ss002', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc002', date: '2025-11-10', period: 2, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop10a1', className: '10A1', roomId: '102' },
  { id: 'ss003', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc003', date: '2025-11-10', period: 3, subjectId: 'van', subjectName: 'Ngữ văn', classId: 'lop10a1', className: '10A1', roomId: '101' },
  { id: 'ss004', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc004', date: '2025-11-10', period: 4, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop10a1', className: '10A1', roomId: '105' },
  { id: 'ss005', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc005', date: '2025-11-10', period: 5, subjectId: 'hoa', subjectName: 'Hóa học', classId: 'lop10a1', className: '10A1', roomId: '303' },
  { id: 'ss006', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc006', date: '2025-11-10', period: 6, subjectId: 'td', subjectName: 'Thể dục', classId: 'lop10a1', className: '10A1', roomId: 'Sân bãi' },

  // Học sinh lớp 10A1 - Ngày Thứ 3
  { id: 'ss007', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc007', date: '2025-11-11', period: 1, subjectId: 'van', subjectName: 'Ngữ văn', classId: 'lop10a1', className: '10A1', roomId: '101' },
  { id: 'ss008', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc008', date: '2025-11-11', period: 2, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a1', className: '10A1', roomId: '101' },
  { id: 'ss009', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc009', date: '2025-11-11', period: 3, subjectId: 'sinh', subjectName: 'Sinh học', classId: 'lop10a1', className: '10A1', roomId: '304' },
  { id: 'ss010', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc010', date: '2025-11-11', period: 4, subjectId: 'gdcd', subjectName: 'Giáo dục công dân', classId: 'lop10a1', className: '10A1', roomId: '101' },
  { id: 'ss011', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc011', date: '2025-11-11', period: 5, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop10a1', className: '10A1', roomId: '105' },
  { id: 'ss012', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc012', date: '2025-11-11', period: 6, subjectId: 'su', subjectName: 'Lịch sử', classId: 'lop10a1', className: '10A1', roomId: '101' },

  // Học sinh lớp 10A1 - Ngày Thứ 4
  { id: 'ss013', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc013', date: '2025-11-12', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a1', className: '10A1', roomId: '101' },
  { id: 'ss014', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc014', date: '2025-11-12', period: 2, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop10a1', className: '10A1', roomId: '102' },
  { id: 'ss015', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc015', date: '2025-11-12', period: 3, subjectId: 'hoa', subjectName: 'Hóa học', classId: 'lop10a1', className: '10A1', roomId: '303' },
  { id: 'ss016', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc016', date: '2025-11-12', period: 4, subjectId: 'tin', subjectName: 'Tin học', classId: 'lop10a1', className: '10A1', roomId: 'PH01' },
  { id: 'ss017', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc017', date: '2025-11-12', period: 5, subjectId: 'dia', subjectName: 'Địa lý', classId: 'lop10a1', className: '10A1', roomId: '402' },
  { id: 'ss018', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc018', date: '2025-11-12', period: 6, subjectId: 'van', subjectName: 'Ngữ văn', classId: 'lop10a1', className: '10A1', roomId: '101' },

  // Học sinh lớp 10A1 - Ngày Thứ 5
  { id: 'ss019', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc019', date: '2025-11-13', period: 1, subjectId: 'sinh', subjectName: 'Sinh học', classId: 'lop10a1', className: '10A1', roomId: '304' },
  { id: 'ss020', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc020', date: '2025-11-13', period: 2, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a1', className: '10A1', roomId: '101' },
  { id: 'ss021', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc021', date: '2025-11-13', period: 3, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop10a1', className: '10A1', roomId: '105' },
  { id: 'ss022', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc022', date: '2025-11-13', period: 4, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop10a1', className: '10A1', roomId: '102' },
  { id: 'ss023', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc023', date: '2025-11-13', period: 5, subjectId: 'hoa', subjectName: 'Hóa học', classId: 'lop10a1', className: '10A1', roomId: '303' },
  { id: 'ss024', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc024', date: '2025-11-13', period: 6, subjectId: 'cn', subjectName: 'Công nghệ', classId: 'lop10a1', className: '10A1', roomId: '501' },

  // Học sinh lớp 10A1 - Ngày Thứ 6
  { id: 'ss025', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc025', date: '2025-11-14', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop10a1', className: '10A1', roomId: '101' },
  { id: 'ss026', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc026', date: '2025-11-14', period: 2, subjectId: 'van', subjectName: 'Ngữ văn', classId: 'lop10a1', className: '10A1', roomId: '101' },
  { id: 'ss027', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc027', date: '2025-11-14', period: 3, subjectId: 'dia', subjectName: 'Địa lý', classId: 'lop10a1', className: '10A1', roomId: '402' },
  { id: 'ss028', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc028', date: '2025-11-14', period: 4, subjectId: 'amnhac', subjectName: 'Âm nhạc', classId: 'lop10a1', className: '10A1', roomId: '601' },
  { id: 'ss029', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc029', date: '2025-11-14', period: 5, subjectId: 'mythuat', subjectName: 'Mỹ thuật', classId: 'lop10a1', className: '10A1', roomId: '602' },
  { id: 'ss030', studentId: 'hs001', studentName: 'Nguyễn Văn A', scheduleId: 'sc030', date: '2025-11-14', period: 6, subjectId: 'su', subjectName: 'Lịch sử', classId: 'lop10a1', className: '10A1', roomId: '401' },

  // Học sinh lớp 11A1 - Ngày Thứ 2
  { id: 'ss031', studentId: 'hs002', studentName: 'Trần Thị B', scheduleId: 'sc031', date: '2025-11-10', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop11a1', className: '11A1', roomId: '201' },
  { id: 'ss032', studentId: 'hs002', studentName: 'Trần Thị B', scheduleId: 'sc032', date: '2025-11-10', period: 2, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop11a1', className: '11A1', roomId: '102' },
  { id: 'ss033', studentId: 'hs002', studentName: 'Trần Thị B', scheduleId: 'sc033', date: '2025-11-10', period: 3, subjectId: 'van', subjectName: 'Ngữ văn', classId: 'lop11a1', className: '11A1', roomId: '201' },
  { id: 'ss034', studentId: 'hs002', studentName: 'Trần Thị B', scheduleId: 'sc034', date: '2025-11-10', period: 4, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop11a1', className: '11A1', roomId: '105' },
  { id: 'ss035', studentId: 'hs002', studentName: 'Trần Thị B', scheduleId: 'sc035', date: '2025-11-10', period: 5, subjectId: 'hoa', subjectName: 'Hóa học', classId: 'lop11a1', className: '11A1', roomId: '303' },
  { id: 'ss036', studentId: 'hs002', studentName: 'Trần Thị B', scheduleId: 'sc036', date: '2025-11-10', period: 6, subjectId: 'sinh', subjectName: 'Sinh học', classId: 'lop11a1', className: '11A1', roomId: '304' },

  // Học sinh lớp 12A1 - Ngày Thứ 2
  { id: 'ss037', studentId: 'hs003', studentName: 'Lê Văn C', scheduleId: 'sc061', date: '2025-11-10', period: 1, subjectId: 'toan', subjectName: 'Toán học', classId: 'lop12a1', className: '12A1', roomId: '301' },
  { id: 'ss038', studentId: 'hs003', studentName: 'Lê Văn C', scheduleId: 'sc062', date: '2025-11-10', period: 2, subjectId: 'ly', subjectName: 'Vật lý', classId: 'lop12a1', className: '12A1', roomId: '102' },
  { id: 'ss039', studentId: 'hs003', studentName: 'Lê Văn C', scheduleId: 'sc063', date: '2025-11-10', period: 3, subjectId: 'van', subjectName: 'Ngữ văn', classId: 'lop12a1', className: '12A1', roomId: '301' },
  { id: 'ss040', studentId: 'hs003', studentName: 'Lê Văn C', scheduleId: 'sc064', date: '2025-11-10', period: 4, subjectId: 'anh', subjectName: 'Tiếng Anh', classId: 'lop12a1', className: '12A1', roomId: '105' },
  { id: 'ss041', studentId: 'hs003', studentName: 'Lê Văn C', scheduleId: 'sc065', date: '2025-11-10', period: 5, subjectId: 'hoa', subjectName: 'Hóa học', classId: 'lop12a1', className: '12A1', roomId: '303' },
  { id: 'ss042', studentId: 'hs003', studentName: 'Lê Văn C', scheduleId: 'sc066', date: '2025-11-10', period: 6, subjectId: 'sinh', subjectName: 'Sinh học', classId: 'lop12a1', className: '12A1', roomId: '304' },
];

export default mockStudentSchedules;
