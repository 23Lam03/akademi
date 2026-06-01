// mockYearResults.js - 30+ kết quả năm học
// Relationships: linked to students (studentId), classes (classId)

import { mockStudents } from './mockStudents';

const academicYears = ['2023-2024', '2024-2025', '2025-2026'];

// Tạo điểm ngẫu nhiên
const randScore = (min = 0, max = 10) => +(Math.random() * (max - min) + min).toFixed(1);
const randValidScore = () => +(Math.random() * 5 + 5).toFixed(1);

// Lấy hạnh kiểm từ điểm TB
const getConduct = (avg) => {
  if (avg >= 8.5) return 'tot';
  if (avg >= 7.5) return 'kha';
  if (avg >= 6.5) return 'tb';
  return 'yeu';
};

// Tạo year results
const generateYearResults = () => {
  const results = [];
  let id = 1;

  mockStudents.forEach((student) => {
    academicYears.forEach((academicYear) => {
      // Skip 2025-2026 for grade 12 (year not complete)
      if (academicYear === '2025-2026' && student.className?.startsWith('12')) {
        return;
      }

      const semester1Gpa = randValidScore();
      const semester2Gpa = randValidScore();
      const yearGpa = +((semester1Gpa + semester2Gpa) / 2).toFixed(2);
      const finalGpa = yearGpa; // Same as yearGpa for simplicity

      const rank = Math.floor(Math.random() * 40) + 1;
      const classRank = Math.floor(Math.random() * 30) + 1;
      const gradeRank = Math.floor(Math.random() * 100) + 1;

      const totalCredits = Math.floor(Math.random() * 20) + 30;

      // Random certificates
      const certificates = [];
      if (yearGpa >= 8.5) certificates.push('Học sinh Giỏi');
      if (yearGpa >= 9.0) certificates.push('Học sinh Xuất sắc');
      if (yearGpa >= 8.0 && Math.random() > 0.5) certificates.push('Học sinh Tiên tiến');
      if (Math.random() > 0.7) certificates.push('Giải thưởng Hóa học');
      if (Math.random() > 0.7) certificates.push('Giải thưởng Toán học');

      results.push({
        id: `yr${String(id).padStart(4, '0')}`,
        studentId: student.id,
        studentName: student.fullName,
        studentCode: student.studentCode,
        classId: student.classId,
        className: student.className,
        academicYear,
        yearGpa,
        semester1Gpa,
        semester2Gpa,
        finalGpa,
        conduct: getConduct(yearGpa),
        rank,
        classRank,
        gradeRank,
        promoted: yearGpa >= 5,
        certificates,
        totalCredits,
        recordedAt: new Date(Date.parse(`${academicYear.split('-')[1]}-08-15`)).toISOString(),
      });

      id++;
    });
  });

  return results;
};

export const mockYearResults = generateYearResults();
export default mockYearResults;
