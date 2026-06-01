// mockClasses.js - 20 lớp học
// Relationships: linked to teachers (homeroom), students (via classId), schedules

export const mockClasses = [
  // Khối 10
  { id: 'lop10a1', classCode: '10A1', className: '10A1', grade: 10, homeroomTeacherId: null, homeroomTeacherName: 'Nguyễn Thị Mai', studentCount: 0, room: '101', academicYear: '2025-2026', status: 'active' },
  { id: 'lop10a2', classCode: '10A2', className: '10A2', grade: 10, homeroomTeacherId: null, homeroomTeacherName: 'Trần Văn Hùng', studentCount: 0, room: '102', academicYear: '2025-2026', status: 'active' },
  { id: 'lop10a3', classCode: '10A3', className: '10A3', grade: 10, homeroomTeacherId: null, homeroomTeacherName: 'Lê Thu Hương', studentCount: 0, room: '103', academicYear: '2025-2026', status: 'active' },
  { id: 'lop10a4', classCode: '10A4', className: '10A4', grade: 10, homeroomTeacherId: null, homeroomTeacherName: 'Phạm Đình Khoa', studentCount: 0, room: '104', academicYear: '2025-2026', status: 'active' },
  { id: 'lop10a5', classCode: '10A5', className: '10A5', grade: 10, homeroomTeacherId: null, homeroomTeacherName: 'Hoàng Thị Lan', studentCount: 0, room: '105', academicYear: '2025-2026', status: 'active' },
  { id: 'lop10a6', classCode: '10A6', className: '10A6', grade: 10, homeroomTeacherId: null, homeroomTeacherName: 'Vũ Minh Đức', studentCount: 0, room: '106', academicYear: '2025-2026', status: 'active' },

  // Khối 11
  { id: 'lop11a1', classCode: '11A1', className: '11A1', grade: 11, homeroomTeacherId: null, homeroomTeacherName: 'Đặng Thị Phương', studentCount: 0, room: '201', academicYear: '2025-2026', status: 'active' },
  { id: 'lop11a2', classCode: '11A2', className: '11A2', grade: 11, homeroomTeacherId: null, homeroomTeacherName: 'Bùi Công Tâm', studentCount: 0, room: '202', academicYear: '2025-2026', status: 'active' },
  { id: 'lop11a3', classCode: '11A3', className: '11A3', grade: 11, homeroomTeacherId: null, homeroomTeacherName: 'Nguyễn Văn An', studentCount: 0, room: '203', academicYear: '2025-2026', status: 'active' },
  { id: 'lop11a4', classCode: '11A4', className: '11A4', grade: 11, homeroomTeacherId: null, homeroomTeacherName: 'Trần Thị Bình', studentCount: 0, room: '204', academicYear: '2025-2026', status: 'active' },
  { id: 'lop11a5', classCode: '11A5', className: '11A5', grade: 11, homeroomTeacherId: null, homeroomTeacherName: 'Lê Thị Chi', studentCount: 0, room: '205', academicYear: '2025-2026', status: 'active' },
  { id: 'lop11a6', classCode: '11A6', className: '11A6', grade: 11, homeroomTeacherId: null, homeroomTeacherName: 'Hoàng Đình Cường', studentCount: 0, room: '206', academicYear: '2025-2026', status: 'active' },

  // Khối 12
  { id: 'lop12a1', classCode: '12A1', className: '12A1', grade: 12, homeroomTeacherId: null, homeroomTeacherName: 'Nguyễn Thị Mai', studentCount: 0, room: '301', academicYear: '2025-2026', status: 'active' },
  { id: 'lop12a2', classCode: '12A2', className: '12A2', grade: 12, homeroomTeacherId: null, homeroomTeacherName: 'Trần Văn Hùng', studentCount: 0, room: '302', academicYear: '2025-2026', status: 'active' },
  { id: 'lop12a3', classCode: '12A3', className: '12A3', grade: 12, homeroomTeacherId: null, homeroomTeacherName: 'Lê Thu Hương', studentCount: 0, room: '303', academicYear: '2025-2026', status: 'active' },
  { id: 'lop12a4', classCode: '12A4', className: '12A4', grade: 12, homeroomTeacherId: null, homeroomTeacherName: 'Phạm Đình Khoa', studentCount: 0, room: '304', academicYear: '2025-2026', status: 'active' },
  { id: 'lop12a5', classCode: '12A5', className: '12A5', grade: 12, homeroomTeacherId: null, homeroomTeacherName: 'Hoàng Thị Lan', studentCount: 0, room: '305', academicYear: '2025-2026', status: 'active' },
  { id: 'lop12a6', classCode: '12A6', className: '12A6', grade: 12, homeroomTeacherId: null, homeroomTeacherName: 'Vũ Minh Đức', studentCount: 0, room: '306', academicYear: '2025-2026', status: 'active' },

  // Lớp bổ túc
  { id: 'lopbotuc1', classCode: 'BT12A1', className: 'BT12A1', grade: 12, homeroomTeacherId: null, homeroomTeacherName: 'Đặng Thị Phương', studentCount: 0, room: '401', academicYear: '2025-2026', status: 'active' },
  { id: 'lopbotuc2', classCode: 'BT12A2', className: 'BT12A2', grade: 12, homeroomTeacherId: null, homeroomTeacherName: 'Bùi Công Tâm', studentCount: 0, room: '402', academicYear: '2025-2026', status: 'active' },
];

export default mockClasses;
