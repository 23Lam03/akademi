// mockTranscripts.js - 30+ bản điểm học sinh
// Relationships: linked to students (studentId)

import { mockStudents } from './mockStudents';
import { mockSubjects } from './mockSubjects';

const purposes = ['official', 'unofficial', 'duplicate'];
const statuses = ['issued', 'pending', 'cancelled'];

// Tạo điểm ngẫu nhiên
const randValidScore = () => +(Math.random() * 5 + 5).toFixed(1);

// Lấy xếp loại từ điểm TB
const getLetterGrade = (avg) => {
  if (avg >= 9) return 'A';
  if (avg >= 8) return 'B';
  if (avg >= 6.5) return 'C';
  if (avg >= 5) return 'D';
  return 'F';
};

// Tạo transcript number
const generateTranscriptNumber = (index) => {
  const year = new Date().getFullYear();
  return `TK${year}${String(index).padStart(5, '0')}`;
};

// Tạo transcripts
const generateTranscripts = () => {
  const transcripts = [];
  let id = 1;

  // Mỗi học sinh có thể có nhiều bản điểm
  mockStudents.forEach((student, studentIndex) => {
    // Bản điểm chính thức
    const semesters = [
      { semester: 'HK1', academicYear: '2024-2025' },
      { semester: 'HK2', academicYear: '2024-2025' },
    ];

    // Thêm HK1 2025-2026 cho tất cả trừ khối 12
    if (!student.className?.startsWith('12')) {
      semesters.push({ semester: 'HK1', academicYear: '2025-2026' });
    }

    const semesterData = semesters.map((sem) => {
      const subjects = mockSubjects.slice(0, 12).map((subject) => {
        const avgScore = randValidScore();
        return {
          subjectId: subject.id,
          name: subject.subjectName,
          credits: subject.credits || 1,
          averageScore: avgScore,
          letterGrade: getLetterGrade(avgScore),
        };
      });

      const weightedSum = subjects.reduce((sum, s) => sum + s.averageScore * s.credits, 0);
      const totalCredits = subjects.reduce((sum, s) => sum + s.credits, 0);
      const gpa = +(weightedSum / totalCredits).toFixed(2);

      return {
        semester: sem.semester,
        academicYear: sem.academicYear,
        subjects,
        semesterGpa: gpa,
      };
    });

    const overallGpa = +(semesterData.reduce((sum, s) => sum + s.semesterGpa, 0) / semesterData.length).toFixed(2);
    const ranking = Math.floor(Math.random() * 40) + 1;

    transcripts.push({
      id: `tr${String(id).padStart(4, '0')}`,
      studentId: student.id,
      studentName: student.fullName,
      studentCode: student.studentCode,
      className: student.className,
      transcriptNumber: generateTranscriptNumber(id),
      issueDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      purpose: 'official',
      academicYears: ['2024-2025', '2025-2026'],
      semesters: semesterData,
      gpa: overallGpa,
      ranking,
      status: 'issued',
      issuedBy: 'Nguyễn Thị Mai',
    });

    id++;

    // Thêm bản điểm không chính thức cho một số học sinh
    if (Math.random() > 0.6) {
      transcripts.push({
        id: `tr${String(id).padStart(4, '0')}`,
        studentId: student.id,
        studentName: student.fullName,
        studentCode: student.studentCode,
        className: student.className,
        transcriptNumber: generateTranscriptNumber(id),
        issueDate: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000).toISOString(),
        purpose: 'unofficial',
        academicYears: ['2024-2025'],
        semesters: semesterData.slice(0, 2),
        gpa: overallGpa,
        ranking,
        status: 'issued',
        issuedBy: 'Trần Văn Hùng',
      });

      id++;
    }

    // Thêm bản điểm xin cấp lại cho một số học sinh
    if (Math.random() > 0.8) {
      transcripts.push({
        id: `tr${String(id).padStart(4, '0')}`,
        studentId: student.id,
        studentName: student.fullName,
        studentCode: student.studentCode,
        className: student.className,
        transcriptNumber: generateTranscriptNumber(id),
        issueDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        purpose: 'duplicate',
        academicYears: ['2023-2024', '2024-2025'],
        semesters: semesterData,
        gpa: overallGpa - 0.2,
        ranking: ranking + Math.floor(Math.random() * 5),
        status: 'pending',
        issuedBy: 'Lê Thu Hương',
      });

      id++;
    }
  });

  return transcripts;
};

export const mockTranscripts = generateTranscripts();
export default mockTranscripts;
