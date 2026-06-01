// mockConductRecords.js - 40+ bản ghi hạnh kiểm
// Relationships: linked to students (studentId)

import { mockStudents } from './mockStudents';

const semesters = ['HK1', 'HK2'];
const academicYears = ['2023-2024', '2024-2025', '2025-2026'];

const conductRatings = ['tot', 'kha', 'tb', 'yeu'];

// Tiêu chuẩn đánh giá hạnh kiểm
const conductCriteria = [
  { criterion: 'Ý thức chấp hành nội quy, quy định của nhà trường', maxScore: 10 },
  { criterion: 'Ý thức tham gia các hoạt động chung của tập thể', maxScore: 10 },
  { criterion: 'Tinh thần học tập, lao động', maxScore: 10 },
  { criterion: 'Kính trọng thầy cô, giúp đỡ bạn bè', maxScore: 10 },
  { criterion: 'Trung thực, không điểm kiểm tra gian lận', maxScore: 10 },
  { criterion: 'Tham gia các hoạt động xã hội, tình nguyện', maxScore: 10 },
  { criterion: 'Bảo vệ môi trường, giữ gìn vệ sinh trường lớp', maxScore: 10 },
  { criterion: 'An toàn giao thông, không vi phạm pháp luật', maxScore: 10 },
];

// Tạo điểm ngẫu nhiên
const randScore = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Tạo criteria scores
const generateCriteria = (conductRating) => {
  const baseScore = conductRating === 'tot' ? 9 : conductRating === 'kha' ? 8 : conductRating === 'tb' ? 6 : 5;
  
  return conductCriteria.map((c) => ({
    criterion: c.criterion,
    score: Math.min(10, Math.max(1, baseScore + randScore(-1, 1))),
  }));
};

// Tạo final rating dựa trên criteria
const calculateFinalRating = (criteria) => {
  const avgScore = criteria.reduce((sum, c) => sum + c.score, 0) / criteria.length;
  
  if (avgScore >= 9) return 'tot';
  if (avgScore >= 8) return 'kha';
  if (avgScore >= 6) return 'tb';
  return 'yeu';
};

// Tạo conduct records
const generateConductRecords = () => {
  const records = [];
  let id = 1;

  mockStudents.forEach((student) => {
    semesters.forEach((semester) => {
      academicYears.forEach((academicYear) => {
        // Skip HK2 2025-2026 cho khối 12
        if (semester === 'HK2' && academicYear === '2025-2026' && student.className?.startsWith('12')) {
          return;
        }

        // Random rating với xác suất
        const rand = Math.random();
        let rating;
        if (rand > 0.6) rating = 'tot';
        else if (rand > 0.35) rating = 'kha';
        else if (rand > 0.15) rating = 'tb';
        else rating = 'yeu';

        const criteria = generateCriteria(rating);
        const finalRating = calculateFinalRating(criteria);

        const comments = [
          'Học sinh ngoan ngoãn, chăm chỉ học tập',
          'Học sinh có tiến bộ rõ rệt trong học tập',
          'Học sinh tích cực tham gia các hoạt động tập thể',
          'Cần cố gắng hơn trong học tập',
          'Học sinh hoàn thành tốt các nhiệm vụ được giao',
          'Học sinh có tinh thần trách nhiệm cao',
        ];

        const teacherComments = [
          'Gương mẫu trong học tập và rèn luyện',
          'Cần phát huy hơn nữa',
          'Được các thầy cô yêu quý',
          'Tích cực giúp đỡ bạn bè',
          'Tham gia tốt các hoạt động lớp',
        ];

        records.push({
          id: `cr${String(id).padStart(4, '0')}`,
          studentId: student.id,
          studentName: student.fullName,
          studentCode: student.studentCode,
          className: student.className,
          semester,
          academicYear,
          rating: finalRating,
          criteria,
          comments: comments[randScore(0, comments.length - 1)],
          teacherComments: teacherComments[randScore(0, teacherComments.length - 1)],
          finalRating,
          recordedAt: new Date(Date.parse(`${academicYear.split('-')[0]}-${semester === 'HK1' ? '12' : '06'}-25`)).toISOString(),
          recordedBy: 'Nguyễn Thị Mai',
        });

        id++;
      });
    });
  });

  return records;
};

export const mockConductRecords = generateConductRecords();
export default mockConductRecords;
