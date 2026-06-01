// mockAcademicRecords.js - 100+ bản ghi điểm học tập
// Relationships: linked to students (studentId), subjects (subjectId), classes (classId)

import { mockStudents } from './mockStudents';
import { mockSubjects } from './mockSubjects';
import { mockClasses } from './mockClasses';

const semesters = ['HK1', 'HK2'];
const academicYears = ['2024-2025', '2025-2026'];

// Tạo điểm ngẫu nhiên trong khoảng 0-10
const randScore = (min = 0, max = 10) => +(Math.random() * (max - min) + min).toFixed(1);

// Tạo điểm hợp lệ (thường 5-10 cho học sinh active)
const randValidScore = () => +(Math.random() * 5 + 5).toFixed(1);

// Tính điểm trung bình theo công thức
const calculateAverage = (oralScore, fifteenMin1, fifteenMin2, onePeriod1, onePeriod2, midterm, final) => {
  // Công thức: (M + P1 + P2 + T1 + T2*2 + G*2 + F*3) / 9
  const total = oralScore + fifteenMin1 + fifteenMin2 + onePeriod1 + (onePeriod2 * 2) + (midterm * 2) + (final * 3);
  return +(total / 9).toFixed(2);
};

// Lấy xếp loại từ điểm TB
const getLetterGrade = (avg) => {
  if (avg >= 9) return 'A';
  if (avg >= 8) return 'B';
  if (avg >= 6.5) return 'C';
  if (avg >= 5) return 'D';
  return 'F';
};

// Tạo academic records
const generateAcademicRecords = () => {
  const records = [];
  let id = 1;

  mockStudents.forEach((student) => {
    semesters.forEach((semester) => {
      academicYears.forEach((academicYear) => {
        // Skip HK2 2025-2026 cho khối 12 (chưa thi)
        if (semester === 'HK2' && academicYear === '2025-2026' && student.className?.startsWith('12')) {
          return;
        }

        mockSubjects.slice(0, 12).forEach((subject) => {
          const oralScore = randValidScore();
          const fifteenMinScore1 = randValidScore();
          const fifteenMinScore2 = randValidScore();
          const onePeriodScore1 = randValidScore();
          const onePeriodScore2 = randValidScore();
          const midtermScore = randValidScore();
          const finalScore = randValidScore();

          const averageScore = calculateAverage(
            oralScore,
            fifteenMinScore1,
            fifteenMinScore2,
            onePeriodScore1,
            onePeriodScore2,
            midtermScore,
            finalScore
          );

          const letterGrade = getLetterGrade(averageScore);
          const rank = Math.floor(Math.random() * 40) + 1;

          records.push({
            id: `ar${String(id).padStart(4, '0')}`,
            studentId: student.id,
            studentName: student.fullName,
            studentCode: student.studentCode,
            subjectId: subject.id,
            subjectName: subject.subjectName,
            classId: student.classId,
            className: student.className,
            semester,
            academicYear,
            oralScore,
            fifteenMinScore1,
            fifteenMinScore2,
            onePeriodScore1,
            onePeriodScore2,
            midtermScore,
            finalScore,
            averageScore,
            letterGrade,
            rank,
            recordedAt: new Date(Date.parse(`${academicYear.split('-')[0]}-${semester === 'HK1' ? '12' : '06'}-15`)).toISOString(),
            updatedAt: new Date().toISOString(),
          });

          id++;
        });
      });
    });
  });

  return records;
};

export const mockAcademicRecords = generateAcademicRecords();
export default mockAcademicRecords;
