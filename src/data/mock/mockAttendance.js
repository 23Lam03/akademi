// mockAttendance.js - Dữ liệu điểm danh học sinh
// Relationships: linked to students (studentId)

const generateAttendance = () => {
  const records = [];
  const studentIds = Array.from({ length: 100 }, (_, i) => `hs${String(i + 1).padStart(3, '0')}`);
  
  const studentNames = [
    'Nguyen Van Minh', 'Tran Thi Lan', 'Le Hoang Nam', 'Pham Thu Ha', 'Hoang Duc Anh',
    'Vu Cong Hieu', 'Ngo Mai Phuong', 'Dang Minh Tuan', 'Bui Thi Yen', 'Truong Thanh Thuy',
    'Nguyen Thi Phuong Linh', 'Tran Duc Manh', 'Le Thi Huong Giang', 'Pham Van Tien', 'Hoang Thi Mai',
    'Vu Thi Thu Hang', 'Dang Van Quang', 'Bui Minh Chau', 'Nguyen Dinh Khoa', 'Trinh Thi Thanh Thao',
    'Ly Van Sang', 'Phan Thi Ngoc Tram', 'Duong Minh Duc', 'Tran Anh Tuan', 'Vo Thi Kim Oanh',
    'Ho Van Phong', 'Nguyen Thi Hong Nhung', 'Le Van Hung', 'Truong Minh Tue', 'Pham Dinh Phu',
    'Nguyen Hoang Long', 'Tran Thi Hanh', 'Le Cong Minh', 'Pham Thi Lan Phuong', 'Hoang Van Duc',
    'Vu Thi Thu Minh', 'Dang Van Thang', 'Bui Thi Hong Phuong', 'Nguyen Dinh Trung', 'Trinh Thi Ngoc Anh',
    'Ly Van Bao', 'Phan Thi My Duyen', 'Duong Thi Ngoc Ha', 'Tran Van Khai', 'Vo Thi Hong Ngoc',
    'Ho Van Tri', 'Nguyen Thi Thanh Trang', 'Le Van Tam', 'Truong Thi Phuong Thao', 'Pham Dinh Hoang',
    'Nguyen Thi Hai Yen', 'Tran Van Nhan', 'Le Thi Thu Huong', 'Pham Van Toan', 'Hoang Thi Thanh Thuy',
    'Vu Duc Anh', 'Dang Ngoc Minh Chau', 'Bui Van Phong', 'Nguyen Thi Thanh Thuy', 'Trinh Van Quang',
    'Nguyen Van Minh Quan', 'Tran Thi Kim Anh', 'Le Duc Thinh', 'Pham Thi Ngoc Han', 'Hoang Van Nam',
    'Vo Thi Thu Trang', 'Dang Van Hai', 'Bui Thi Huong Giang', 'Nguyen Dinh Kien', 'Trinh Ngoc Diep',
    'Ly Van Duy', 'Phan Thi Thanh Ha', 'Duong Van Thong', 'Tran Thi Minh Chau', 'Vu Dinh Phu',
    'Nguyen Thi Thu Ha', 'Tran Van Sy', 'Le Thi Phuong Thao', 'Pham Duc Minh', 'Hoang Thi Lan Anh',
    'Vu Thi Thanh Mai', 'Dang Van Hung', 'Bui Ngoc Han', 'Nguyen Van Thanh', 'Trinh Thi My Linh',
    'Ly Thi Thu Huong', 'Pham Van Trung', 'Hoang Ngoc Lan', 'Vo Dinh Toan', 'Nguyen Thi Thu Thao',
    'Tran Van Lam', 'Le Thi Hong Nga', 'Pham Dinh Thang', 'Hoang Thi Kim Oanh', 'Vu Ngoc Minh',
    'Dang Thi Thanh Ha', 'Bui Van Tien', 'Nguyen Thi Phuong Loan', 'Trinh Van Dat', 'Le Thi Thu Hong',
  ];

  const statusOptions = ['present', 'excused', 'absent'];
  const statusWeights = [0.92, 0.05, 0.03];

  const getWeightedStatus = () => {
    const rand = Math.random();
    let cumulative = 0;
    for (let i = 0; i < statusOptions.length; i++) {
      cumulative += statusWeights[i];
      if (rand < cumulative) return statusOptions[i];
    }
    return 'present';
  };

  const startDate = new Date('2025-09-01');
  const endDate = new Date('2025-12-31');
  const allDates = [];
  
  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    if (d.getDay() !== 0 && d.getDay() !== 6) {
      allDates.push(d.toISOString().split('T')[0]);
    }
  }

  let id = 1;
  studentIds.forEach((studentId, idx) => {
    const studentName = studentNames[idx] || studentNames[0];
    const classMap = {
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
    const className = classMap[studentId] || '10A1';

    const sampleDates = allDates.filter(() => Math.random() > 0.1);
    
    sampleDates.forEach((date) => {
      records.push({
        id: id++,
        studentId,
        studentName,
        className,
        date,
        status: getWeightedStatus(),
        note: '',
      });
    });
  });

  return records;
};

export const mockAttendance = generateAttendance();
export default mockAttendance;
