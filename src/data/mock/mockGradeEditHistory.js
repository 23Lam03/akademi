// mockGradeEditHistory.js - 35 bản ghi lịch sử chỉnh sửa điểm
// Relationships: linked to grades (gradeId), students (studentId), teachers (teacherId)

import { mockStudents } from './mockStudents';
import { mockTeachers } from './mockTeachers';

// Các trường điểm có thể chỉnh sửa
const editableFields = [
  { field: 'oralScore', label: 'Điểm miệng' },
  { field: 'fifteenMinScore1', label: 'Điểm 15 phút lần 1' },
  { field: 'fifteenMinScore2', label: 'Điểm 15 phút lần 2' },
  { field: 'onePeriodScore1', label: 'Điểm 1 tiết lần 1' },
  { field: 'onePeriodScore2', label: 'Điểm 1 tiết lần 2' },
  { field: 'midtermScore', label: 'Điểm giữa kỳ' },
  { field: 'finalScore', label: 'Điểm cuối kỳ' },
];

// Lý do chỉnh sửa
const editReasons = [
  'Sai sót khi nhập điểm',
  'Học sinh làm bài bổ sung',
  'Phúc tra điểm theo yêu cầu',
  'Điều chỉnh theo rubric',
  'Cập nhật điểm thi lại',
  'Nhập thiếu điểm',
  'Sửa lỗi hệ thống',
];

// Địa chỉ IP mẫu
const ipAddresses = [
  '192.168.1.101',
  '192.168.1.102',
  '192.168.1.105',
  '10.0.0.50',
  '10.0.0.51',
  '172.16.0.10',
];

// Tạo ngày giờ ngẫu nhiên trong khoảng thời gian
const randomDate = (start, end) => {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString();
};

// Lấy giá trị ngẫu nhiên từ mảng
const randomPick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Tạo điểm ngẫu nhiên hợp lệ
const randomScore = () => +(Math.random() * 5 + 5).toFixed(1);

// Tạo lịch sử chỉnh sửa điểm
const generateGradeEditHistory = () => {
  const records = [];
  let id = 1;
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  // Tạo 35 bản ghi
  for (let i = 0; i < 35; i++) {
    const student = mockStudents[Math.floor(Math.random() * Math.min(20, mockStudents.length))];
    const teacher = mockTeachers[Math.floor(Math.random() * Math.min(10, mockTeachers.length))];
    const fieldInfo = randomPick(editableFields);
    const oldScore = randomScore();
    const newScore = randomScore();

    // Đảm bảo old và new khác nhau
    const finalOldScore = oldScore;
    const finalNewScore = oldScore < 5 ? oldScore + 1 : oldScore - 1;

    records.push({
      id: `geh${String(id).padStart(4, '0')}`,
      gradeId: `ar${String(Math.floor(Math.random() * 200) + 1).padStart(4, '0')}`,
      studentId: student.id,
      studentName: student.fullName,
      studentCode: student.studentCode,
      teacherId: teacher.id,
      teacherName: teacher.fullName,
      editedField: fieldInfo.field,
      editedFieldLabel: fieldInfo.label,
      oldValue: finalOldScore,
      newValue: finalNewScore,
      editedAt: randomDate(thirtyDaysAgo, now),
      reason: randomPick(editReasons),
      ipAddress: randomPick(ipAddresses),
    });

    id++;
  }

  // Sắp xếp theo thời gian giảm dần (mới nhất trước)
  records.sort((a, b) => new Date(b.editedAt) - new Date(a.editedAt));

  return records;
};

export const mockGradeEditHistory = generateGradeEditHistory();
export default mockGradeEditHistory;
