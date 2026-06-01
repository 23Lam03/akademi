// mockTeachers.js - 30 giáo viên
// Relationships: linked to subjects (subjectIds), classes (homeroom), schedules

export const mockTeachers = [
  // Toán
  { id: 'gv001', teacherCode: 'GV001', avatar: null, fullName: 'Nguyễn Thị Mai', gender: 'Nữ', email: 'mai.nt@akademi.edu.vn', phone: '0911234001', address: '111 Đường Võ Văn Tần, Quận 3, TP.HCM', subjectId: 'toan', subjectName: 'Toán học', qualification: 'Thạc sĩ', experienceYears: 15, salary: 15000000, status: 'active', joinDate: '2010-09-01' },
  { id: 'gv002', teacherCode: 'GV002', avatar: null, fullName: 'Trần Văn Hùng', gender: 'Nam', email: 'hung.tv@akademi.edu.vn', phone: '0911234002', address: '222 Đường Phạm Ngũ Lão, Quận 1, TP.HCM', subjectId: 'toan', subjectName: 'Toán học', qualification: 'Giáo viên chính', experienceYears: 12, salary: 14000000, status: 'active', joinDate: '2012-09-01' },
  { id: 'gv003', teacherCode: 'GV003', avatar: null, fullName: 'Lê Thu Hương', gender: 'Nữ', email: 'huong.lt@akademi.edu.vn', phone: '0911234003', address: '333 Đường Cao Thắng, Quận 3, TP.HCM', subjectId: 'toan', subjectName: 'Toán học', qualification: 'Giáo viên', experienceYears: 8, salary: 12000000, status: 'active', joinDate: '2016-09-01' },
  { id: 'gv004', teacherCode: 'GV004', avatar: null, fullName: 'Phạm Đình Khoa', gender: 'Nam', email: 'khoa.pd@akademi.edu.vn', phone: '0911234004', address: '444 Đường Lý Tự Trọng, Quận 1, TP.HCM', subjectId: 'toan', subjectName: 'Toán học', qualification: 'Giáo viên', experienceYears: 6, salary: 11000000, status: 'active', joinDate: '2018-09-01' },

  // Ngữ văn
  { id: 'gv005', teacherCode: 'GV005', avatar: null, fullName: 'Hoàng Thị Lan', gender: 'Nữ', email: 'lan.ht@akademi.edu.vn', phone: '0911234005', address: '555 Đường Hai Bà Trưng, Quận 1, TP.HCM', subjectId: 'van', subjectName: 'Ngữ văn', qualification: 'Thạc sĩ', experienceYears: 18, salary: 16000000, status: 'active', joinDate: '2008-09-01' },
  { id: 'gv006', teacherCode: 'GV006', avatar: null, fullName: 'Vũ Minh Đức', gender: 'Nam', email: 'duc.vm@akademi.edu.vn', phone: '0911234006', address: '666 Đường Nguyễn Huệ, Quận 1, TP.HCM', subjectId: 'van', subjectName: 'Ngữ văn', qualification: 'Giáo viên chính', experienceYears: 14, salary: 14500000, status: 'active', joinDate: '2011-09-01' },
  { id: 'gv007', teacherCode: 'GV007', avatar: null, fullName: 'Đặng Thị Phương', gender: 'Nữ', email: 'phuong.dt@akademi.edu.vn', phone: '0911234007', address: '777 Đường Pasteur, Quận 3, TP.HCM', subjectId: 'van', subjectName: 'Ngữ văn', qualification: 'Giáo viên', experienceYears: 10, salary: 13000000, status: 'active', joinDate: '2014-09-01' },

  // Tiếng Anh
  { id: 'gv008', teacherCode: 'GV008', avatar: null, fullName: 'Bùi Công Tâm', gender: 'Nam', email: 'tam.bc@akademi.edu.vn', phone: '0911234008', address: '888 Đường Đề Thám, Quận 1, TP.HCM', subjectId: 'anh', subjectName: 'Tiếng Anh', qualification: 'Giáo viên chính', experienceYears: 16, salary: 15500000, status: 'active', joinDate: '2009-09-01' },
  { id: 'gv009', teacherCode: 'GV009', avatar: null, fullName: 'Nguyễn Văn An', gender: 'Nam', email: 'an.nv@akademi.edu.vn', phone: '0911234009', address: '999 Đường Trần Hưng Đạo, Quận 5, TP.HCM', subjectId: 'anh', subjectName: 'Tiếng Anh', qualification: 'Thạc sĩ', experienceYears: 12, salary: 14000000, status: 'active', joinDate: '2012-09-01' },
  { id: 'gv010', teacherCode: 'GV010', avatar: null, fullName: 'Trần Thị Bình', gender: 'Nữ', email: 'binh.tt@akademi.edu.vn', phone: '0911234010', address: '101 Đường Lê Lợi, Quận 1, TP.HCM', subjectId: 'anh', subjectName: 'Tiếng Anh', qualification: 'Giáo viên', experienceYears: 7, salary: 11500000, status: 'active', joinDate: '2017-09-01' },

  // Vật lý
  { id: 'gv011', teacherCode: 'GV011', avatar: null, fullName: 'Lê Thị Chi', gender: 'Nữ', email: 'chi.lt@akademi.edu.vn', phone: '0911234011', address: '112 Đường Nguyễn Trãi, Quận 1, TP.HCM', subjectId: 'ly', subjectName: 'Vật lý', qualification: 'Thạc sĩ', experienceYears: 14, salary: 14500000, status: 'active', joinDate: '2011-09-01' },
  { id: 'gv012', teacherCode: 'GV012', avatar: null, fullName: 'Hoàng Đình Cường', gender: 'Nam', email: 'cuong.hd@akademi.edu.vn', phone: '0911234012', address: '123 Đường Điện Biên Phủ, Quận Bình Thạnh, TP.HCM', subjectId: 'ly', subjectName: 'Vật lý', qualification: 'Giáo viên', experienceYears: 10, salary: 13000000, status: 'active', joinDate: '2014-09-01' },
  { id: 'gv013', teacherCode: 'GV013', avatar: null, fullName: 'Võ Thị Dung', gender: 'Nữ', email: 'dung.vt@akademi.edu.vn', phone: '0911234013', address: '134 Đường Phan Văn Trị, Quận Gò Vấp, TP.HCM', subjectId: 'ly', subjectName: 'Vật lý', qualification: 'Giáo viên', experienceYears: 6, salary: 11000000, status: 'active', joinDate: '2018-09-01' },

  // Hóa học
  { id: 'gv014', teacherCode: 'GV014', avatar: null, fullName: 'Phạm Văn Dũng', gender: 'Nam', email: 'dung.pv@akademi.edu.vn', phone: '0911234014', address: '145 Đường Tô Ký, Quận 12, TP.HCM', subjectId: 'hoa', subjectName: 'Hóa học', qualification: 'Thạc sĩ', experienceYears: 13, salary: 14200000, status: 'active', joinDate: '2012-09-01' },
  { id: 'gv015', teacherCode: 'GV015', avatar: null, fullName: 'Trịnh Thị Hương', gender: 'Nữ', email: 'huong.tt@akademi.edu.vn', phone: '0911234015', address: '156 Đường Quang Trung, Quận Gò Vấp, TP.HCM', subjectId: 'hoa', subjectName: 'Hóa học', qualification: 'Giáo viên chính', experienceYears: 11, salary: 13500000, status: 'active', joinDate: '2013-09-01' },
  { id: 'gv016', teacherCode: 'GV016', avatar: null, fullName: 'Nguyễn Thị Hoa', gender: 'Nữ', email: 'hoa.nt@akademi.edu.vn', phone: '0911234016', address: '167 Đường Lê Văn Việt, Quận Thủ Đức, TP.HCM', subjectId: 'hoa', subjectName: 'Hóa học', qualification: 'Giáo viên', experienceYears: 5, salary: 10500000, status: 'active', joinDate: '2019-09-01' },

  // Sinh học
  { id: 'gv017', teacherCode: 'GV017', avatar: null, fullName: 'Lý Văn Minh', gender: 'Nam', email: 'minh.lv@akademi.edu.vn', phone: '0911234017', address: '178 Đường Kha Vạn Cân, Quận Thủ Đức, TP.HCM', subjectId: 'sinh', subjectName: 'Sinh học', qualification: 'Giáo viên chính', experienceYears: 15, salary: 15000000, status: 'active', joinDate: '2010-09-01' },
  { id: 'gv018', teacherCode: 'GV018', avatar: null, fullName: 'Phan Thị Thu', gender: 'Nữ', email: 'thu.pt@akademi.edu.vn', phone: '0911234018', address: '189 Đường Nguyễn Oai, Quận 9, TP.HCM', subjectId: 'sinh', subjectName: 'Sinh học', qualification: 'Thạc sĩ', experienceYears: 9, salary: 12500000, status: 'active', joinDate: '2015-09-01' },
  { id: 'gv019', teacherCode: 'GV019', avatar: null, fullName: 'Đặng Văn Sang', gender: 'Nam', email: 'sang.dv@akademi.edu.vn', phone: '0911234019', address: '190 Đường Lê Đại Hành, Quận 11, TP.HCM', subjectId: 'sinh', subjectName: 'Sinh học', qualification: 'Giáo viên', experienceYears: 7, salary: 11500000, status: 'active', joinDate: '2017-09-01' },

  // Lịch sử
  { id: 'gv020', teacherCode: 'GV020', avatar: null, fullName: 'Bùi Thị Yến', gender: 'Nữ', email: 'yen.bt@akademi.edu.vn', phone: '0911234020', address: '201 Đường Sư Vạn Hạnh, Quận 10, TP.HCM', subjectId: 'su', subjectName: 'Lịch sử', qualification: 'Giáo viên', experienceYears: 11, salary: 13500000, status: 'active', joinDate: '2013-09-01' },
  { id: 'gv021', teacherCode: 'GV021', avatar: null, fullName: 'Nguyễn Đức Thắng', gender: 'Nam', email: 'thang.nd@akademi.edu.vn', phone: '0911234021', address: '212 Đường Tân Hương, Quận Tân Phú, TP.HCM', subjectId: 'su', subjectName: 'Lịch sử', qualification: 'Giáo viên', experienceYears: 8, salary: 12000000, status: 'active', joinDate: '2016-09-01' },

  // Địa lý
  { id: 'gv022', teacherCode: 'GV022', avatar: null, fullName: 'Trần Thị Hà', gender: 'Nữ', email: 'ha.tt@akademi.edu.vn', phone: '0911234022', address: '223 Đường Hòa Bình, Quận Tân Bình, TP.HCM', subjectId: 'dia', subjectName: 'Địa lý', qualification: 'Giáo viên chính', experienceYears: 13, salary: 14200000, status: 'active', joinDate: '2012-09-01' },
  { id: 'gv023', teacherCode: 'GV023', avatar: null, fullName: 'Lê Văn Phong', gender: 'Nam', email: 'phong.lv@akademi.edu.vn', phone: '0911234023', address: '234 Đường Trường Chinh, Quận Tân Bình, TP.HCM', subjectId: 'dia', subjectName: 'Địa lý', qualification: 'Giáo viên', experienceYears: 6, salary: 11000000, status: 'active', joinDate: '2018-09-01' },

  // GDCD
  { id: 'gv024', teacherCode: 'GV024', avatar: null, fullName: 'Võ Minh Tuấn', gender: 'Nam', email: 'tuan.vm@akademi.edu.vn', phone: '0911234024', address: '245 Đường Cộng Hòa, Quận Tân Bình, TP.HCM', subjectId: 'gdcd', subjectName: 'Giáo dục công dân', qualification: 'Thạc sĩ', experienceYears: 12, salary: 14000000, status: 'active', joinDate: '2013-09-01' },
  { id: 'gv025', teacherCode: 'GV025', avatar: null, fullName: 'Đặng Thị Lan', gender: 'Nữ', email: 'lan.dt@akademi.edu.vn', phone: '0911234025', address: '256 Đường Lê Lai, Quận Bình Thạnh, TP.HCM', subjectId: 'gdcd', subjectName: 'Giáo dục công dân', qualification: 'Giáo viên', experienceYears: 9, salary: 12500000, status: 'active', joinDate: '2015-09-01' },

  // Tin học
  { id: 'gv026', teacherCode: 'GV026', avatar: null, fullName: 'Phạm Hồng Sơn', gender: 'Nam', email: 'son.ph@akademi.edu.vn', phone: '0911234026', address: '267 Đường Bạch Đằng, Quận Bình Thạnh, TP.HCM', subjectId: 'tin', subjectName: 'Tin học', qualification: 'Kỹ sư', experienceYears: 10, salary: 13000000, status: 'active', joinDate: '2014-09-01' },
  { id: 'gv027', teacherCode: 'GV027', avatar: null, fullName: 'Trịnh Thu Hương', gender: 'Nữ', email: 'huong.tt@akademi.edu.vn', phone: '0911234027', address: '278 Đường Nguyễn Văn Giai, Quận 4, TP.HCM', subjectId: 'tin', subjectName: 'Tin học', qualification: 'Giáo viên', experienceYears: 5, salary: 10500000, status: 'active', joinDate: '2019-09-01' },

  // Thể dục
  { id: 'gv028', teacherCode: 'GV028', avatar: null, fullName: 'Nguyễn Văn Hùng', gender: 'Nam', email: 'hung.nv@akademi.edu.vn', phone: '0911234028', address: '289 Đường Đại lộ Đông Tây, Quận 2, TP.HCM', subjectId: 'td', subjectName: 'Thể dục', qualification: 'Giáo viên chính', experienceYears: 16, salary: 15500000, status: 'active', joinDate: '2009-09-01' },
  { id: 'gv029', teacherCode: 'GV029', avatar: null, fullName: 'Lê Thị Hà My', gender: 'Nữ', email: 'my.lth@akademi.edu.vn', phone: '0911234029', address: '290 Đường Mai Chí Thọ, Quận 2, TP.HCM', subjectId: 'td', subjectName: 'Thể dục', qualification: 'Giáo viên', experienceYears: 7, salary: 11500000, status: 'active', joinDate: '2017-09-01' },

  // Âm nhạc
  { id: 'gv030', teacherCode: 'GV030', avatar: null, fullName: 'Bùi Minh Châu', gender: 'Nữ', email: 'chau.bm@akademi.edu.vn', phone: '0911234030', address: '301 Đường Nguyễn Duy Trinh, Quận 2, TP.HCM', subjectId: 'amnhac', subjectName: 'Âm nhạc', qualification: 'Cử nhân', experienceYears: 8, salary: 12000000, status: 'active', joinDate: '2016-09-01' },
];

export default mockTeachers;
