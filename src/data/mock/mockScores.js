// mockScores.js - 1000 bản ghi điểm
// Relationships: linked to students (studentId), subjects (subjectId)
// Dữ liệu điểm cho HK1 và HK2 của năm học 2025-2026

const semesters = ['HK1', 'HK2'];
const scoreTypes = [
  { type: '15phut', label: 'Điểm 15 phút' },
  { type: 'mieng', label: 'Điểm miệng' },
  { type: '1tiet', label: 'Điểm 1 tiết' },
];

// Tạo điểm ngẫu nhiên trong khoảng 5-10
const randScore = () => +(Math.random() * 5 + 5).toFixed(1);
// Tạo xếp loại dựa trên điểm TB
const getRank = (avg) => {
  if (avg >= 9) return 'Giỏi';
  if (avg >= 8) return 'Khá';
  if (avg >= 6.5) return 'Trung bình khá';
  if (avg >= 5) return 'Trung bình';
  return 'Yếu';
};

const subjects = [
  { id: 'toan', name: 'Toán học' },
  { id: 'van', name: 'Ngữ văn' },
  { id: 'anh', name: 'Tiếng Anh' },
  { id: 'ly', name: 'Vật lý' },
  { id: 'hoa', name: 'Hóa học' },
  { id: 'sinh', name: 'Sinh học' },
  { id: 'su', name: 'Lịch sử' },
  { id: 'dia', name: 'Địa lý' },
  { id: 'gdcd', name: 'Giáo dục công dân' },
  { id: 'cn', name: 'Công nghệ' },
  { id: 'tin', name: 'Tin học' },
  { id: 'td', name: 'Thể dục' },
];

// Lấy 100 học sinh từ mockStudents (hardcoded để đảm bảo consistency)
const studentIds = Array.from({ length: 100 }, (_, i) => `hs${String(i + 1).padStart(3, '0')}`);

const studentNames = [
  'Nguyễn Văn Minh', 'Trần Thị Lan', 'Lê Hoàng Nam', 'Phạm Thu Hà', 'Hoàng Đức Anh',
  'Vũ Công Hieu', 'Ngô Mai Phương', 'Đặng Minh Tuấn', 'Bùi Thị Yến', 'Trương Thanh Thúy',
  'Nguyễn Thị Phương Linh', 'Trần Đức Mạnh', 'Lê Thị Hương Giang', 'Phạm Văn Tiến', 'Hoàng Thị Mai',
  'Vũ Thị Thu Hằng', 'Đặng Văn Quang', 'Bùi Minh Châu', 'Nguyễn Đình Khoa', 'Trịnh Thị Thanh Thảo',
  'Lý Văn Sang', 'Phan Thị Ngọc Trâm', 'Dương Minh Đức', 'Trần Anh Tuấn', 'Võ Thị Kim Oanh',
  'Hồ Văn Phong', 'Nguyễn Thị Hồng Nhung', 'Lê Văn Hùng', 'Trương Minh Tuệ', 'Phạm Đình Phú',
  'Nguyễn Hoàng Long', 'Trần Thị Hạnh', 'Lê Công Minh', 'Phạm Thị Lan Phương', 'Hoàng Văn Đức',
  'Vũ Thị Thu Minh', 'Đặng Văn Thắng', 'Bùi Thị Hồng Phượng', 'Nguyễn Đình Trung', 'Trịnh Thị Ngọc Ánh',
  'Lý Văn Bảo', 'Phan Thị Mỹ Duyên', 'Dương Thị Ngọc Hà', 'Trần Văn Khải', 'Võ Thị Hồng Ngọc',
  'Hồ Văn Trí', 'Nguyễn Thị Thanh Trang', 'Lê Văn Tâm', 'Trương Thị Phương Thảo', 'Phạm Đình Hoàng',
  'Nguyễn Thị Hải Yến', 'Trần Văn Nhân', 'Lê Thị Thu Hường', 'Phạm Văn Toàn', 'Hoàng Thị Thanh Thúy',
  'Vũ Đức Anh', 'Đặng Ngọc Minh Châu', 'Bùi Văn Phong', 'Nguyễn Thị Thanh Thủy', 'Trịnh Văn Quang',
  'Nguyễn Văn Minh Quân', 'Trần Thị Kim Anh', 'Lê Đức Thịnh', 'Phạm Thị Ngọc Hân', 'Hoàng Văn Nam',
  'Võ Thị Thu Trang', 'Đặng Văn Hải', 'Bùi Thị Hương Giang', 'Nguyễn Đình Kiên', 'Trịnh Ngọc Diệp',
  'Lý Văn Duy', 'Phan Thị Thanh Hà', 'Dương Văn Thông', 'Trần Thị Minh Châu', 'Vũ Đình Phú',
  'Nguyễn Thị Thu Hà', 'Trần Văn Sỹ', 'Lê Thị Phương Thảo', 'Phạm Đức Minh', 'Hoàng Thị Lan Anh',
  'Vũ Thị Thanh Mai', 'Đặng Văn Hùng', 'Bùi Ngọc Hân', 'Nguyễn Văn Thành', 'Trịnh Thị Mỹ Linh',
  'Lý Thị Thu Hương', 'Phạm Văn Trung', 'Hoàng Ngọc Lan', 'Võ Đình Toàn', 'Nguyễn Thị Thu Thảo',
  'Trần Văn Lâm', 'Lê Thị Hồng Nga', 'Phạm Đình Thắng', 'Hoàng Thị Kim Oanh', 'Vũ Ngọc Minh',
  'Đặng Thị Thanh Hà', 'Bùi Văn Tiến', 'Nguyễn Thị Phương Loan', 'Trịnh Văn Đạt', 'Lê Thị Thu Hồng',
];

const generateScores = () => {
  const records = [];
  let id = 1;

  studentIds.forEach((studentId, idx) => {
    const studentName = studentNames[idx] || studentNames[0];
    const studentClassMap = {
      'hs001':'10A1','hs002':'10A1','hs003':'10A1','hs004':'10A1','hs005':'10A1',
      'hs006':'10A2','hs007':'10A2','hs008':'10A2','hs009':'10A2','hs010':'10A2',
      'hs011':'10A3','hs012':'10A3','hs013':'10A3','hs014':'10A3','hs015':'10A3',
      'hs016':'10A4','hs017':'10A4','hs018':'10A4','hs019':'10A4','hs020':'10A4',
      'hs021':'10A5','hs022':'10A5','hs023':'10A5','hs024':'10A5','hs025':'10A5',
      'hs026':'10A6','hs027':'10A6','hs028':'10A6','hs029':'10A6','hs030':'10A6',
      'hs031':'11A1','hs032':'11A1','hs033':'11A1','hs034':'11A1','hs035':'11A1',
      'hs036':'11A2','hs037':'11A2','hs038':'11A2','hs039':'11A2','hs040':'11A2',
      'hs041':'11A3','hs042':'11A3','hs043':'11A3','hs044':'11A3','hs045':'11A3',
      'hs046':'11A4','hs047':'11A4','hs048':'11A4','hs049':'11A4','hs050':'11A4',
      'hs051':'11A5','hs052':'11A5','hs053':'11A5','hs054':'11A5','hs055':'11A5',
      'hs056':'11A6','hs057':'11A6','hs058':'11A6','hs059':'11A6','hs060':'11A6',
      'hs061':'12A1','hs062':'12A1','hs063':'12A1','hs064':'12A1','hs065':'12A1',
      'hs066':'12A2','hs067':'12A2','hs068':'12A2','hs069':'12A2','hs070':'12A2',
      'hs071':'12A3','hs072':'12A3','hs073':'12A3','hs074':'12A3','hs075':'12A3',
      'hs076':'12A4','hs077':'12A4','hs078':'12A4','hs079':'12A4','hs080':'12A4',
      'hs081':'12A5','hs082':'12A5','hs083':'12A5','hs084':'12A5','hs085':'12A5',
      'hs086':'12A6','hs087':'12A6','hs088':'12A6','hs089':'12A6','hs090':'12A6',
      'hs091':'BT12A1','hs092':'BT12A1','hs093':'BT12A1','hs094':'BT12A1','hs095':'BT12A1',
      'hs096':'BT12A2','hs097':'BT12A2','hs098':'BT12A2','hs099':'BT12A2','hs100':'BT12A2',
    };
    const className = studentClassMap[studentId] || '10A1';

    // Mỗi học sinh có điểm cho mỗi học kỳ, mỗi môn (12 môn)
    semesters.forEach((sem) => {
      // Chỉ tạo điểm HK1 cho khối 12 (vì HK2 2025-2026 chưa thi)
      if (sem === 'HK2' && className.startsWith('12')) return;

      subjects.forEach((subject) => {
        // Tạo 3 loại điểm: 15 phút, miệng, 1 tiết, giữa kỳ, cuối kỳ
        const oral1 = randScore();
        const oral2 = randScore();
        const test15_1 = randScore();
        const test15_2 = randScore();
        const test15_3 = randScore();
        const test1_1 = randScore();
        const midterm = randScore();
        const final = randScore();

        const avg = +((oral1 + oral2 + test15_1 + test15_2 + test15_3 + test1_1 + midterm + final) / 8).toFixed(1);

        records.push({
          id: id++,
          studentId,
          studentName,
          className,
          subjectId: subject.id,
          subjectName: subject.name,
          semester: sem,
          oralScore: +(oral1 + oral2).toFixed(1),
          test15Min: +(test15_1 + test15_2 + test15_3).toFixed(1),
          test1Period: test1_1,
          midtermExam: midterm,
          finalExam: final,
          averageScore: avg,
          rank: getRank(avg),
        });
      });
    });
  });

  return records;
};

export const mockScores = generateScores();
export default mockScores;
