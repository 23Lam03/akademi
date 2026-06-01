// mockSemesterResults.js - 50+ kết quả học kỳ
// Relationships: linked to students (studentId), classes (classId)

import { mockStudents } from './mockStudents';
import { mockSubjects } from './mockSubjects';

const semesters = ['HK1', 'HK2'];
const academicYears = ['2024-2025', '2025-2026'];

// Tạo điểm ngẫu nhiên
const randScore = (min = 0, max = 10) => +(Math.random() * (max - min) + min).toFixed(1);
const randValidScore = () => +(Math.random() * 5 + 5).toFixed(1);

// Lấy xếp loại từ điểm TB
const getLetterGrade = (avg) => {
  if (avg >= 9) return 'A';
  if (avg >= 8) return 'B';
  if (avg >= 6.5) return 'C';
  if (avg >= 5) return 'D';
  return 'F';
};

// Lấy hạnh kiểm từ điểm TB
const getConduct = (avg) => {
  if (avg >= 8.5) return 'tot';
  if (avg >= 7.5) return 'kha';
  if (avg >= 6.5) return 'tb';
  return 'yeu';
};

// Lấy trạng thái từ GPA
const getStatus = (gpa, failedSubjects) => {
  if (failedSubjects > 3) return 'fail';
  if (failedSubjects > 0) return 'probation';
  return 'pass';
};

// Tạo semester results
const generateSemesterResults = () => {
  const results = [];
  let id = 1;

  mockStudents.forEach((student) => {
    semesters.forEach((semester) => {
      academicYears.forEach((academicYear) => {
        // Skip HK2 2025-2026 cho khối 12
        if (semester === 'HK2' && academicYear === '2025-2026' && student.className?.startsWith('12')) {
          return;
        }

        // Tạo điểm cho các môn học chính
        const subjectResults = mockSubjects.slice(0, 12).map((subject) => {
          const avgScore = randValidScore();
          return {
            subjectId: subject.id,
            name: subject.subjectName,
            averageScore: avgScore,
            letterGrade: getLetterGrade(avgScore),
            credits: subject.credits || 1,
          };
        });

        const totalCredits = subjectResults.reduce((sum, s) => sum + s.credits, 0);
        const weightedSum = subjectResults.reduce((sum, s) => sum + s.averageScore * s.credits, 0);
        const gpa = +(weightedSum / totalCredits).toFixed(2);
        const averageScore = +(weightedSum / subjectResults.length).toFixed(2);

        const failedSubjects = subjectResults.filter(s => s.averageScore < 5).length;
        const passedSubjects = subjectResults.length - failedSubjects;

        results.push({
          id: `sr${String(id).padStart(4, '0')}`,
          studentId: student.id,
          studentName: student.fullName,
          studentCode: student.studentCode,
          classId: student.classId,
          className: student.className,
          semester,
          academicYear,
          gpa,
          subjects: subjectResults,
          conduct: getConduct(averageScore),
          averageScore,
          rank: Math.floor(Math.random() * 40) + 1,
          totalCredits,
          passedSubjects,
          failedSubjects,
          status: getStatus(gpa, failedSubjects),
          recordedAt: new Date(Date.parse(`${academicYear.split('-')[0]}-${semester === 'HK1' ? '12' : '06'}-30`)).toISOString(),
        });

        id++;
      });
    });
  });

  return results;
};

export const mockSemesterResults = generateSemesterResults();
export default mockSemesterResults;
