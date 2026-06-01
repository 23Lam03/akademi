// mockSubjects.js - 20 môn học
// Relationships: linked to teachers (teacherId), scores (subjectId), schedules

export const mockSubjects = [
  { id: 'toan', subjectCode: 'MAT', subjectName: 'Toán học', description: 'Toán học bao gồm đại số, hình học, giải tích', teacherId: null, teacherName: 'Nguyễn Thị Mai', credits: 4, status: 'active' },
  { id: 'van', subjectCode: 'VNL', subjectName: 'Ngữ văn', description: 'Ngữ văn bao gồm văn học, ngôn ngữ, làm văn', teacherId: null, teacherName: 'Trần Văn Hùng', credits: 4, status: 'active' },
  { id: 'anh', subjectCode: 'ENG', subjectName: 'Tiếng Anh', description: 'Tiếng Anh bao gồm ngữ pháp, từ vựng, giao tiếp', teacherId: null, teacherName: 'Lê Thu Hương', credits: 3, status: 'active' },
  { id: 'ly', subjectCode: 'PHY', subjectName: 'Vật lý', description: 'Vật lý bao gồm cơ học, nhiệt học, điện từ, quang học', teacherId: null, teacherName: 'Phạm Đình Khoa', credits: 4, status: 'active' },
  { id: 'hoa', subjectCode: 'CHE', subjectName: 'Hóa học', description: 'Hóa học bao gồm hóa vô cơ, hữu cơ, hóa lý', teacherId: null, teacherName: 'Hoàng Thị Lan', credits: 4, status: 'active' },
  { id: 'sinh', subjectCode: 'BIO', subjectName: 'Sinh học', description: 'Sinh học bao gồm tế bào, di truyền, tiến hóa', teacherId: null, teacherName: 'Vũ Minh Đức', credits: 3, status: 'active' },
  { id: 'su', subjectCode: 'HIS', subjectName: 'Lịch sử', description: 'Lịch sử Việt Nam và thế giới', teacherId: null, teacherName: 'Đặng Thị Phương', credits: 2, status: 'active' },
  { id: 'dia', subjectCode: 'GEO', subjectName: 'Địa lý', description: 'Địa lý tự nhiên và kinh tế - xã hội', teacherId: null, teacherName: 'Bùi Công Tâm', credits: 2, status: 'active' },
  { id: 'gdcd', subjectCode: 'CIV', subjectName: 'Giáo dục công dân', description: 'Giáo dục công dân và đạo đức, pháp luật', teacherId: null, teacherName: 'Nguyễn Văn An', credits: 1, status: 'active' },
  { id: 'cn', subjectCode: 'TEC', subjectName: 'Công nghệ', description: 'Công nghệ thông tin và kỹ thuật', teacherId: null, teacherName: 'Trần Thị Bình', credits: 2, status: 'active' },
  { id: 'tin', subjectCode: 'INF', subjectName: 'Tin học', description: 'Tin học ứng dụng và lập trình cơ bản', teacherId: null, teacherName: 'Trần Thị Bình', credits: 2, status: 'active' },
  { id: 'td', subjectCode: 'PE', subjectName: 'Thể dục', description: 'Giáo dục thể chất và sức khỏe', teacherId: null, teacherName: 'Hoàng Đình Cường', credits: 1, status: 'active' },
  { id: 'amnhac', subjectCode: 'MUS', subjectName: 'Âm nhạc', description: 'Âm nhạc và mỹ thuật', teacherId: null, teacherName: 'Lê Thị Chi', credits: 1, status: 'active' },
  { id: 'mythuat', subjectCode: 'ART', subjectName: 'Mỹ thuật', description: 'Mỹ thuật và thiết kế', teacherId: null, teacherName: 'Lê Thị Chi', credits: 1, status: 'active' },
  { id: 'qd', subjectCode: 'MIL', subjectName: 'Quốc phòng', description: 'Giáo dục quốc phòng và an ninh', teacherId: null, teacherName: 'Hoàng Đình Cường', credits: 1, status: 'active' },
  { id: 'suup', subjectCode: 'OTH', subjectName: 'Tự chọn', description: 'Các môn tự chọn bổ trợ', teacherId: null, teacherName: '', credits: 2, status: 'active' },

  // Chương trình nâng cao
  { id: 'tinhocnangcao', subjectCode: 'INC', subjectName: 'Tin học nâng cao', description: 'Lập trình Python, C++ nâng cao', teacherId: null, teacherName: 'Trần Thị Bình', credits: 2, status: 'active' },
  { id: 'anhso', subjectCode: 'AMC', subjectName: 'Tiếng Anh chuyên', description: 'Tiếng Anh IELTS, TOEFL preparation', teacherId: null, teacherName: 'Lê Thu Hương', credits: 3, status: 'active' },
  { id: 'toanchuyen', subjectCode: 'MTC', subjectName: 'Toán chuyên', description: 'Toán học nâng cao, olympic', teacherId: null, teacherName: 'Nguyễn Thị Mai', credits: 4, status: 'active' },
  { id: 'vatlychuyen', subjectCode: 'PHY', subjectName: 'Vật lý chuyên', description: 'Vật lý nâng cao, olympic', teacherId: null, teacherName: 'Phạm Đình Khoa', credits: 4, status: 'active' },
];

export default mockSubjects;
