// mockTeacherPerformance.js - 40+ performance records
// Relationships: linked to teachers (teacherId)

const generateMetrics = (baseScore = 7) => ({
  teachingSkill: Math.min(10, Math.max(1, baseScore + (Math.random() * 2 - 1))),
  studentEngagement: Math.min(10, Math.max(1, baseScore + (Math.random() * 2 - 1))),
  curriculumCompletion: Math.min(10, Math.max(1, baseScore + (Math.random() * 2 - 1))),
  professionalDevelopment: Math.min(10, Math.max(1, baseScore + (Math.random() * 2 - 1))),
  attendance: Math.min(10, Math.max(1, baseScore + (Math.random() * 1.5 - 0.75))),
  punctuality: Math.min(10, Math.max(1, baseScore + (Math.random() * 1.5 - 0.75))),
  collaboration: Math.min(10, Math.max(1, baseScore + (Math.random() * 2 - 1))),
  innovation: Math.min(10, Math.max(1, baseScore - 1 + (Math.random() * 2))),
});

const calculateAverage = (metrics) => {
  const values = Object.values(metrics);
  return values.reduce((sum, val) => sum + val, 0) / values.length;
};

const getRating = (average) => {
  if (average >= 9) return 'Xuất sắc';
  if (average >= 8) return 'Giỏi';
  if (average >= 7) return 'Khá';
  if (average >= 5) return 'Trung bình';
  return 'Yếu';
};

const comments = [
  'Giảng dạy tốt, được học sinh yêu mến',
  'Có tinh thần trách nhiệm cao, hoàn thành tốt nhiệm vụ',
  'Tích cực tham gia các hoạt động chuyên môn',
  'Cần cải thiện việc quản lý lớp học',
  'Chủ động đổi mới phương pháp giảng dạy',
  'Kết hợp tốt giữa lý thuyết và thực hành',
  'Thường xuyên cập nhật kiến thức chuyên môn',
  'Hợp tác tốt với đồng nghiệp và phụ huynh',
  'Cần bổ sung thêm hoạt động thực hành cho học sinh',
  'Được đánh giá cao bởi học sinh và phụ huynh',
  'Chưa hoàn thành chương trình giảng dạy theo kế hoạch',
  'Tích cực tham gia bồi dưỡng chuyên môn',
  'Có khả năng ứng dụng công nghệ thông tin trong giảng dạy',
  'Cần chú trọng hơn đến việc cá nhân hóa việc giảng dạy',
  'Hoàn thành xuất sắc các nhiệm vụ được giao',
];

const evaluators = [
  'Hiệu trưởng Nguyễn Văn A',
  'Phó Hiệu trưởng Trần Thị B',
  'Trưởng bộ môn Toán Lê Văn C',
  'Trưởng bộ môn Ngữ văn Phạm Thị D',
  'Trưởng bộ môn Tiếng Anh Hoàng Văn E',
  'Trưởng bộ môn Vật lý Vũ Thị F',
  'Trưởng bộ môn Hóa học Đặng Văn G',
  'Trưởng bộ môn Sinh học Bùi Thị H',
  'Trưởng bộ môn Lịch sử Nguyễn Đức I',
  'Trưởng bộ môn Địa lý Trần Văn K',
  'Trưởng bộ môn GDCD Lê Thị L',
  'Trưởng bộ môn Tin học Phạm Văn M',
  'Trưởng bộ môn Thể dục Hoàng Đình N',
];

export const mockTeacherPerformance = [
  // gv001 - Nguyễn Thị Mai - Toán - 15 years experience
  { id: 'tp001', teacherId: 'gv001', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 9.5, studentEngagement: 9.2, curriculumCompletion: 9.8, professionalDevelopment: 9.0, attendance: 9.8, punctuality: 9.9, collaboration: 9.5, innovation: 9.2 }, averageScore: 9.49, rating: 'Xuất sắc', comments: 'Giảng dạy xuất sắc, chuyên môn vững vàng, được đồng nghiệp và học sinh kính trọng', evaluatedBy: 'Hiệu trưởng Nguyễn Văn A', evaluationDate: '2025-01-15' },
  { id: 'tp002', teacherId: 'gv001', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 9.6, studentEngagement: 9.3, curriculumCompletion: 9.9, professionalDevelopment: 9.1, attendance: 9.9, punctuality: 9.9, collaboration: 9.6, innovation: 9.3 }, averageScore: 9.59, rating: 'Xuất sắc', comments: 'Tiếp tục duy trì phong độ xuất sắc trong suốt năm học', evaluatedBy: 'Hiệu trưởng Nguyễn Văn A', evaluationDate: '2025-06-20' },

  // gv002 - Trần Văn Hùng - Toán - 12 years experience
  { id: 'tp003', teacherId: 'gv002', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 8.8, studentEngagement: 8.5, curriculumCompletion: 9.0, professionalDevelopment: 8.5, attendance: 9.5, punctuality: 9.2, collaboration: 8.8, innovation: 8.2 }, averageScore: 8.81, rating: 'Giỏi', comments: 'Giảng dạy tốt, có kinh nghiệm, hoàn thành tốt nhiệm vụ', evaluatedBy: 'Trưởng bộ môn Toán Lê Văn C', evaluationDate: '2025-01-16' },
  { id: 'tp004', teacherId: 'gv002', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.9, studentEngagement: 8.6, curriculumCompletion: 9.1, professionalDevelopment: 8.6, attendance: 9.6, punctuality: 9.3, collaboration: 8.9, innovation: 8.3 }, averageScore: 8.91, rating: 'Giỏi', comments: 'Có tiến bộ rõ rệt trong học kỳ 2', evaluatedBy: 'Trưởng bộ môn Toán Lê Văn C', evaluationDate: '2025-06-21' },

  // gv003 - Lê Thu Hương - Toán - 8 years experience
  { id: 'tp005', teacherId: 'gv003', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 8.2, studentEngagement: 8.5, curriculumCompletion: 8.5, professionalDevelopment: 8.0, attendance: 9.0, punctuality: 8.8, collaboration: 8.3, innovation: 8.0 }, averageScore: 8.41, rating: 'Giỏi', comments: 'Tích cực, nhiệt tình, được học sinh yêu mến', evaluatedBy: 'Trưởng bộ môn Toán Lê Văn C', evaluationDate: '2025-01-17' },
  { id: 'tp006', teacherId: 'gv003', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.4, studentEngagement: 8.7, curriculumCompletion: 8.7, professionalDevelopment: 8.2, attendance: 9.2, punctuality: 9.0, collaboration: 8.5, innovation: 8.2 }, averageScore: 8.61, rating: 'Giỏi', comments: 'Phát huy tốt những điểm mạnh, cải thiện điểm yếu', evaluatedBy: 'Trưởng bộ môn Toán Lê Văn C', evaluationDate: '2025-06-22' },

  // gv004 - Phạm Đình Khoa - Toán - 6 years experience
  { id: 'tp007', teacherId: 'gv004', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 7.8, studentEngagement: 7.5, curriculumCompletion: 8.0, professionalDevelopment: 7.5, attendance: 8.5, punctuality: 8.2, collaboration: 7.8, innovation: 7.5 }, averageScore: 7.85, rating: 'Khá', comments: 'Hoàn thành nhiệm vụ, cần thêm thời gian để tích lũy kinh nghiệm', evaluatedBy: 'Trưởng bộ môn Toán Lê Văn C', evaluationDate: '2025-01-18' },
  { id: 'tp008', teacherId: 'gv004', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.0, studentEngagement: 7.8, curriculumCompletion: 8.2, professionalDevelopment: 7.8, attendance: 8.8, punctuality: 8.5, collaboration: 8.0, innovation: 7.8 }, averageScore: 7.99, rating: 'Khá', comments: 'Có sự tiến bộ rõ rệt so với học kỳ trước', evaluatedBy: 'Trưởng bộ môn Toán Lê Văn C', evaluationDate: '2025-06-23' },

  // gv005 - Hoàng Thị Lan - Ngữ văn - 18 years experience
  { id: 'tp009', teacherId: 'gv005', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 9.6, studentEngagement: 9.8, curriculumCompletion: 9.5, professionalDevelopment: 9.5, attendance: 9.9, punctuality: 9.8, collaboration: 9.7, innovation: 9.5 }, averageScore: 9.66, rating: 'Xuất sắc', comments: 'Giáo viên lão làng, truyền cảm hứng cho học sinh', evaluatedBy: 'Hiệu trưởng Nguyễn Văn A', evaluationDate: '2025-01-19' },
  { id: 'tp010', teacherId: 'gv005', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 9.7, studentEngagement: 9.9, curriculumCompletion: 9.6, professionalDevelopment: 9.6, attendance: 9.9, punctuality: 9.9, collaboration: 9.8, innovation: 9.6 }, averageScore: 9.75, rating: 'Xuất sắc', comments: 'Một năm học xuất sắc, là tấm gương cho đồng nghiệp', evaluatedBy: 'Hiệu trưởng Nguyễn Văn A', evaluationDate: '2025-06-24' },

  // gv006 - Vũ Minh Đức - Ngữ văn - 14 years experience
  { id: 'tp011', teacherId: 'gv006', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 8.8, studentEngagement: 8.5, curriculumCompletion: 9.0, professionalDevelopment: 8.8, attendance: 9.2, punctuality: 9.0, collaboration: 8.8, innovation: 8.5 }, averageScore: 8.83, rating: 'Giỏi', comments: 'Giảng dạy chắc chắn, có phương pháp riêng', evaluatedBy: 'Trưởng bộ môn Ngữ văn Phạm Thị D', evaluationDate: '2025-01-20' },
  { id: 'tp012', teacherId: 'gv006', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.9, studentEngagement: 8.7, curriculumCompletion: 9.1, professionalDevelopment: 9.0, attendance: 9.3, punctuality: 9.1, collaboration: 8.9, innovation: 8.7 }, averageScore: 8.96, rating: 'Giỏi', comments: 'Tiếp tục duy trì và phát huy', evaluatedBy: 'Trưởng bộ môn Ngữ văn Phạm Thị D', evaluationDate: '2025-06-25' },

  // gv007 - Đặng Thị Phương - Ngữ văn - 10 years experience
  { id: 'tp013', teacherId: 'gv007', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 8.5, studentEngagement: 8.8, curriculumCompletion: 8.5, professionalDevelopment: 8.2, attendance: 9.0, punctuality: 8.8, collaboration: 8.5, innovation: 8.0 }, averageScore: 8.54, rating: 'Giỏi', comments: 'Gần gũi với học sinh, được các em yêu mến', evaluatedBy: 'Trưởng bộ môn Ngữ văn Phạm Thị D', evaluationDate: '2025-01-21' },
  { id: 'tp014', teacherId: 'gv007', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.7, studentEngagement: 9.0, curriculumCompletion: 8.7, professionalDevelopment: 8.4, attendance: 9.2, punctuality: 9.0, collaboration: 8.7, innovation: 8.2 }, averageScore: 8.74, rating: 'Giỏi', comments: 'Cải thiện rõ rệt trong học kỳ 2', evaluatedBy: 'Trưởng bộ môn Ngữ văn Phạm Thị D', evaluationDate: '2025-06-26' },

  // gv008 - Bùi Công Tâm - Tiếng Anh - 16 years experience
  { id: 'tp015', teacherId: 'gv008', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 9.2, studentEngagement: 9.0, curriculumCompletion: 9.5, professionalDevelopment: 9.2, attendance: 9.5, punctuality: 9.3, collaboration: 9.0, innovation: 9.0 }, averageScore: 9.21, rating: 'Xuất sắc', comments: 'Chuyên môn giỏi, phương pháp giảng dạy hiện đại', evaluatedBy: 'Hiệu trưởng Nguyễn Văn A', evaluationDate: '2025-01-22' },
  { id: 'tp016', teacherId: 'gv008', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 9.3, studentEngagement: 9.2, curriculumCompletion: 9.6, professionalDevelopment: 9.3, attendance: 9.6, punctuality: 9.4, collaboration: 9.1, innovation: 9.2 }, averageScore: 9.34, rating: 'Xuất sắc', comments: 'Một trong những giáo viên xuất sắc nhất của trường', evaluatedBy: 'Hiệu trưởng Nguyễn Văn A', evaluationDate: '2025-06-27' },

  // gv009 - Nguyễn Văn An - Tiếng Anh - 12 years experience
  { id: 'tp017', teacherId: 'gv009', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 8.7, studentEngagement: 8.5, curriculumCompletion: 8.8, professionalDevelopment: 8.5, attendance: 9.2, punctuality: 9.0, collaboration: 8.6, innovation: 8.2 }, averageScore: 8.69, rating: 'Giỏi', comments: 'Giảng dạy ổn định, hoàn thành tốt công việc', evaluatedBy: 'Trưởng bộ môn Tiếng Anh Hoàng Văn E', evaluationDate: '2025-01-23' },
  { id: 'tp018', teacherId: 'gv009', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.8, studentEngagement: 8.7, curriculumCompletion: 9.0, professionalDevelopment: 8.7, attendance: 9.3, punctuality: 9.1, collaboration: 8.8, innovation: 8.4 }, averageScore: 8.85, rating: 'Giỏi', comments: 'Duy trì phong độ tốt trong cả năm học', evaluatedBy: 'Trưởng bộ môn Tiếng Anh Hoàng Văn E', evaluationDate: '2025-06-28' },

  // gv010 - Trần Thị Bình - Tiếng Anh - 7 years experience
  { id: 'tp019', teacherId: 'gv010', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 7.8, studentEngagement: 8.0, curriculumCompletion: 8.0, professionalDevelopment: 7.5, attendance: 8.8, punctuality: 8.5, collaboration: 7.8, innovation: 7.5 }, averageScore: 7.99, rating: 'Khá', comments: 'Mới vào nghề, cần thêm thời gian để tích lũy', evaluatedBy: 'Trưởng bộ môn Tiếng Anh Hoàng Văn E', evaluationDate: '2025-01-24' },
  { id: 'tp020', teacherId: 'gv010', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.0, studentEngagement: 8.2, curriculumCompletion: 8.2, professionalDevelopment: 7.8, attendance: 9.0, punctuality: 8.7, collaboration: 8.0, innovation: 7.8 }, averageScore: 8.09, rating: 'Giỏi', comments: 'Có tiến bộ rõ rệt, nhiệt tình với công việc', evaluatedBy: 'Trưởng bộ môn Tiếng Anh Hoàng Văn E', evaluationDate: '2025-06-29' },

  // gv011 - Lê Thị Chi - Vật lý - 14 years experience
  { id: 'tp021', teacherId: 'gv011', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 9.0, studentEngagement: 8.8, curriculumCompletion: 9.2, professionalDevelopment: 9.0, attendance: 9.4, punctuality: 9.2, collaboration: 8.8, innovation: 8.8 }, averageScore: 9.03, rating: 'Xuất sắc', comments: 'Giảng dạy xuất sắc, thí nghiệm thực hành hiệu quả', evaluatedBy: 'Trưởng bộ môn Vật lý Vũ Thị F', evaluationDate: '2025-01-25' },
  { id: 'tp022', teacherId: 'gv011', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 9.1, studentEngagement: 9.0, curriculumCompletion: 9.3, professionalDevelopment: 9.1, attendance: 9.5, punctuality: 9.3, collaboration: 8.9, innovation: 9.0 }, averageScore: 9.15, rating: 'Xuất sắc', comments: 'Tiếp tục là tấm gương sáng cho đồng nghiệp', evaluatedBy: 'Trưởng bộ môn Vật lý Vũ Thị F', evaluationDate: '2025-06-30' },

  // gv012 - Hoàng Đình Cường - Vật lý - 10 years experience
  { id: 'tp023', teacherId: 'gv012', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 8.5, studentEngagement: 8.2, curriculumCompletion: 8.8, professionalDevelopment: 8.3, attendance: 9.0, punctuality: 8.8, collaboration: 8.3, innovation: 8.0 }, averageScore: 8.49, rating: 'Giỏi', comments: 'Hoàn thành tốt nhiệm vụ, có trách nhiệm', evaluatedBy: 'Trưởng bộ môn Vật lý Vũ Thị F', evaluationDate: '2025-01-26' },
  { id: 'tp024', teacherId: 'gv012', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.7, studentEngagement: 8.4, curriculumCompletion: 9.0, professionalDevelopment: 8.5, attendance: 9.2, punctuality: 9.0, collaboration: 8.5, innovation: 8.2 }, averageScore: 8.69, rating: 'Giỏi', comments: 'Cải thiện đáng kể trong học kỳ 2', evaluatedBy: 'Trưởng bộ môn Vật lý Vũ Thị F', evaluationDate: '2025-07-01' },

  // gv013 - Võ Thị Dung - Vật lý - 6 years experience
  { id: 'tp025', teacherId: 'gv013', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 7.5, studentEngagement: 7.8, curriculumCompletion: 7.8, professionalDevelopment: 7.2, attendance: 8.5, punctuality: 8.2, collaboration: 7.5, innovation: 7.2 }, averageScore: 7.71, rating: 'Khá', comments: 'Còn non kinh nghiệm, cần cố gắng hơn', evaluatedBy: 'Trưởng bộ môn Vật lý Vũ Thị F', evaluationDate: '2025-01-27' },
  { id: 'tp026', teacherId: 'gv013', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 7.8, studentEngagement: 8.0, curriculumCompletion: 8.0, professionalDevelopment: 7.5, attendance: 8.8, punctuality: 8.5, collaboration: 7.8, innovation: 7.5 }, averageScore: 7.99, rating: 'Khá', comments: 'Có tiến bộ, nỗ lực trong công việc', evaluatedBy: 'Trưởng bộ môn Vật lý Vũ Thị F', evaluationDate: '2025-07-02' },

  // gv014 - Phạm Văn Dũng - Hóa học - 13 years experience
  { id: 'tp027', teacherId: 'gv014', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 8.9, studentEngagement: 8.7, curriculumCompletion: 9.1, professionalDevelopment: 8.8, attendance: 9.3, punctuality: 9.1, collaboration: 8.7, innovation: 8.5 }, averageScore: 8.89, rating: 'Giỏi', comments: 'Chuyên môn vững, giảng dạy tốt', evaluatedBy: 'Trưởng bộ môn Hóa học Đặng Văn G', evaluationDate: '2025-01-28' },
  { id: 'tp028', teacherId: 'gv014', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 9.0, studentEngagement: 8.9, curriculumCompletion: 9.2, professionalDevelopment: 8.9, attendance: 9.4, punctuality: 9.2, collaboration: 8.8, innovation: 8.7 }, averageScore: 9.01, rating: 'Xuất sắc', comments: 'Hoàn thành xuất sắc nhiệm vụ trong cả năm học', evaluatedBy: 'Trưởng bộ môn Hóa học Đặng Văn G', evaluationDate: '2025-07-03' },

  // gv015 - Trịnh Thị Hương - Hóa học - 11 years experience
  { id: 'tp029', teacherId: 'gv015', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 8.6, studentEngagement: 8.5, curriculumCompletion: 8.8, professionalDevelopment: 8.5, attendance: 9.0, punctuality: 8.8, collaboration: 8.5, innovation: 8.2 }, averageScore: 8.61, rating: 'Giỏi', comments: 'Ổn định, có trách nhiệm với công việc', evaluatedBy: 'Trưởng bộ môn Hóa học Đặng Văn G', evaluationDate: '2025-01-29' },
  { id: 'tp030', teacherId: 'gv015', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.8, studentEngagement: 8.7, curriculumCompletion: 9.0, professionalDevelopment: 8.7, attendance: 9.2, punctuality: 9.0, collaboration: 8.7, innovation: 8.4 }, averageScore: 8.81, rating: 'Giỏi', comments: 'Duy trì phong độ tốt, được đánh giá cao', evaluatedBy: 'Trưởng bộ môn Hóa học Đặng Văn G', evaluationDate: '2025-07-04' },

  // gv016 - Nguyễn Thị Hoa - Hóa học - 5 years experience
  { id: 'tp031', teacherId: 'gv016', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 7.2, studentEngagement: 7.5, curriculumCompletion: 7.5, professionalDevelopment: 7.0, attendance: 8.2, punctuality: 8.0, collaboration: 7.2, innovation: 7.0 }, averageScore: 7.45, rating: 'Khá', comments: 'Mới vào nghề, cần tích lũy thêm kinh nghiệm', evaluatedBy: 'Trưởng bộ môn Hóa học Đặng Văn G', evaluationDate: '2025-01-30' },
  { id: 'tp032', teacherId: 'gv016', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 7.5, studentEngagement: 7.8, curriculumCompletion: 7.8, professionalDevelopment: 7.3, attendance: 8.5, punctuality: 8.3, collaboration: 7.5, innovation: 7.3 }, averageScore: 7.75, rating: 'Khá', comments: 'Có tiến bộ, nhiệt tình với học sinh', evaluatedBy: 'Trưởng bộ môn Hóa học Đặng Văn G', evaluationDate: '2025-07-05' },

  // gv017 - Lý Văn Minh - Sinh học - 15 years experience
  { id: 'tp033', teacherId: 'gv017', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 9.0, studentEngagement: 8.8, curriculumCompletion: 9.2, professionalDevelopment: 9.0, attendance: 9.5, punctuality: 9.3, collaboration: 8.9, innovation: 8.8 }, averageScore: 9.06, rating: 'Xuất sắc', comments: 'Giảng dạy xuất sắc, nhiệt tình với học sinh', evaluatedBy: 'Trưởng bộ môn Sinh học Bùi Thị H', evaluationDate: '2025-01-31' },
  { id: 'tp034', teacherId: 'gv017', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 9.1, studentEngagement: 9.0, curriculumCompletion: 9.3, professionalDevelopment: 9.1, attendance: 9.6, punctuality: 9.4, collaboration: 9.0, innovation: 9.0 }, averageScore: 9.19, rating: 'Xuất sắc', comments: 'Một năm học xuất sắc, là tấm gương cho đồng nghiệp', evaluatedBy: 'Trưởng bộ môn Sinh học Bùi Thị H', evaluationDate: '2025-07-06' },

  // gv018 - Phan Thị Thu - Sinh học - 9 years experience
  { id: 'tp035', teacherId: 'gv018', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 8.3, studentEngagement: 8.5, curriculumCompletion: 8.5, professionalDevelopment: 8.0, attendance: 8.8, punctuality: 8.6, collaboration: 8.2, innovation: 7.8 }, averageScore: 8.34, rating: 'Giỏi', comments: 'Giảng dạy tốt, gần gũi với học sinh', evaluatedBy: 'Trưởng bộ môn Sinh học Bùi Thị H', evaluationDate: '2025-02-01' },
  { id: 'tp036', teacherId: 'gv018', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.5, studentEngagement: 8.7, curriculumCompletion: 8.7, professionalDevelopment: 8.2, attendance: 9.0, punctuality: 8.8, collaboration: 8.4, innovation: 8.0 }, averageScore: 8.54, rating: 'Giỏi', comments: 'Duy trì và phát huy tốt trong học kỳ 2', evaluatedBy: 'Trưởng bộ môn Sinh học Bùi Thị H', evaluationDate: '2025-07-07' },

  // gv019 - Đặng Văn Sang - Sinh học - 7 years experience
  { id: 'tp037', teacherId: 'gv019', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 7.8, studentEngagement: 8.0, curriculumCompletion: 8.0, professionalDevelopment: 7.5, attendance: 8.5, punctuality: 8.3, collaboration: 7.8, innovation: 7.5 }, averageScore: 7.93, rating: 'Khá', comments: 'Hoàn thành nhiệm vụ, cần cố gắng thêm', evaluatedBy: 'Trưởng bộ môn Sinh học Bùi Thị H', evaluationDate: '2025-02-02' },
  { id: 'tp038', teacherId: 'gv019', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.0, studentEngagement: 8.2, curriculumCompletion: 8.2, professionalDevelopment: 7.8, attendance: 8.8, punctuality: 8.5, collaboration: 8.0, innovation: 7.8 }, averageScore: 8.04, rating: 'Giỏi', comments: 'Có tiến bộ rõ rệt so với học kỳ 1', evaluatedBy: 'Trưởng bộ môn Sinh học Bùi Thị H', evaluationDate: '2025-07-08' },

  // gv020 - Bùi Thị Yến - Lịch sử - 11 years experience
  { id: 'tp039', teacherId: 'gv020', academicYear: '2024-2025', semester: 1, metrics: { teachingSkill: 8.5, studentEngagement: 8.3, curriculumCompletion: 8.7, professionalDevelopment: 8.3, attendance: 9.0, punctuality: 8.8, collaboration: 8.3, innovation: 8.0 }, averageScore: 8.49, rating: 'Giỏi', comments: 'Giảng dạy ổn định, có phương pháp', evaluatedBy: 'Trưởng bộ môn Lịch sử Nguyễn Đức I', evaluationDate: '2025-02-03' },
  { id: 'tp040', teacherId: 'gv020', academicYear: '2024-2025', semester: 2, metrics: { teachingSkill: 8.7, studentEngagement: 8.5, curriculumCompletion: 8.9, professionalDevelopment: 8.5, attendance: 9.2, punctuality: 9.0, collaboration: 8.5, innovation: 8.2 }, averageScore: 8.69, rating: 'Giỏi', comments: 'Duy trì phong độ tốt trong cả năm học', evaluatedBy: 'Trưởng bộ môn Lịch sử Nguyễn Đức I', evaluationDate: '2025-07-09' },
];

export default mockTeacherPerformance;
