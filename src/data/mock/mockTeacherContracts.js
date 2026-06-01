// mockTeacherContracts.js - 30+ contract records
// Relationships: linked to teachers (teacherId)

const contractTypes = [
  'Không xác định thời hạn',
  'Xác định thời hạn',
  'Thử việc'
];

const generateAttachments = () => {
  const attachments = ['hopdong.pdf'];
  if (Math.random() > 0.5) attachments.push('bangcap.pdf');
  if (Math.random() > 0.7) attachments.push('quyetdinh.pdf');
  return attachments;
};

export const mockTeacherContracts = [
  // gv001 - Nguyễn Thị Mai - 15 years - Không xác định thời hạn
  { id: 'tc001', teacherId: 'gv001', contractNumber: 'HDGV001/2010', type: 'Không xác định thời hạn', startDate: '2010-09-01', endDate: null, salary: 15000000, status: 'active', signingDate: '2010-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf', 'quyetdinh.pdf'] },
  { id: 'tc002', teacherId: 'gv001', contractNumber: 'HDGV001/2020', type: 'Xác định thời hạn', startDate: '2020-01-01', endDate: '2024-12-31', salary: 16000000, status: 'renewed', signingDate: '2019-12-20', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv002 - Trần Văn Hùng - 12 years
  { id: 'tc003', teacherId: 'gv002', contractNumber: 'HDGV002/2012', type: 'Không xác định thời hạn', startDate: '2012-09-01', endDate: null, salary: 14000000, status: 'active', signingDate: '2012-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf'] },
  { id: 'tc004', teacherId: 'gv002', contractNumber: 'HDGV002/2022', type: 'Xác định thời hạn', startDate: '2022-01-01', endDate: '2026-12-31', salary: 14500000, status: 'active', signingDate: '2021-12-15', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv003 - Lê Thu Hương - 8 years
  { id: 'tc005', teacherId: 'gv003', contractNumber: 'HDGV003/2016', type: 'Xác định thời hạn', startDate: '2016-09-01', endDate: '2019-08-31', salary: 11000000, status: 'expired', signingDate: '2016-08-20', attachments: ['hopdong.pdf'] },
  { id: 'tc006', teacherId: 'gv003', contractNumber: 'HDGV003/2019', type: 'Xác định thời hạn', startDate: '2019-09-01', endDate: '2024-08-31', salary: 12000000, status: 'active', signingDate: '2019-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv004 - Phạm Đình Khoa - 6 years
  { id: 'tc007', teacherId: 'gv004', contractNumber: 'HDGV004/2018', type: 'Thử việc', startDate: '2018-09-01', endDate: '2018-11-30', salary: 8800000, status: 'expired', signingDate: '2018-08-28', attachments: ['hopdong.pdf'] },
  { id: 'tc008', teacherId: 'gv004', contractNumber: 'HDGV004/2018', type: 'Xác định thời hạn', startDate: '2018-12-01', endDate: '2021-11-30', salary: 10000000, status: 'expired', signingDate: '2018-11-25', attachments: ['hopdong.pdf'] },
  { id: 'tc009', teacherId: 'gv004', contractNumber: 'HDGV004/2021', type: 'Xác định thời hạn', startDate: '2021-12-01', endDate: '2026-11-30', salary: 11000000, status: 'active', signingDate: '2021-11-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv005 - Hoàng Thị Lan - 18 years
  { id: 'tc010', teacherId: 'gv005', contractNumber: 'HDGV005/2008', type: 'Không xác định thời hạn', startDate: '2008-09-01', endDate: null, salary: 16000000, status: 'active', signingDate: '2008-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf', 'quyetdinh.pdf'] },
  { id: 'tc011', teacherId: 'gv005', contractNumber: 'HDGV005/2020', type: 'Xác định thời hạn', startDate: '2020-01-01', endDate: '2025-12-31', salary: 17000000, status: 'active', signingDate: '2019-12-20', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv006 - Vũ Minh Đức - 14 years
  { id: 'tc012', teacherId: 'gv006', contractNumber: 'HDGV006/2011', type: 'Không xác định thời hạn', startDate: '2011-09-01', endDate: null, salary: 14500000, status: 'active', signingDate: '2011-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf'] },
  { id: 'tc013', teacherId: 'gv006', contractNumber: 'HDGV006/2021', type: 'Xác định thời hạn', startDate: '2021-01-01', endDate: '2026-12-31', salary: 15000000, status: 'active', signingDate: '2020-12-15', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv007 - Đặng Thị Phương - 10 years
  { id: 'tc014', teacherId: 'gv007', contractNumber: 'HDGV007/2014', type: 'Xác định thời hạn', startDate: '2014-09-01', endDate: '2017-08-31', salary: 11500000, status: 'expired', signingDate: '2014-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc015', teacherId: 'gv007', contractNumber: 'HDGV007/2017', type: 'Xác định thời hạn', startDate: '2017-09-01', endDate: '2022-08-31', salary: 12500000, status: 'expired', signingDate: '2017-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc016', teacherId: 'gv007', contractNumber: 'HDGV007/2022', type: 'Xác định thời hạn', startDate: '2022-09-01', endDate: '2027-08-31', salary: 13000000, status: 'active', signingDate: '2022-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv008 - Bùi Công Tâm - 16 years
  { id: 'tc017', teacherId: 'gv008', contractNumber: 'HDGV008/2009', type: 'Không xác định thời hạn', startDate: '2009-09-01', endDate: null, salary: 15500000, status: 'active', signingDate: '2009-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf', 'quyetdinh.pdf'] },
  { id: 'tc018', teacherId: 'gv008', contractNumber: 'HDGV008/2020', type: 'Xác định thời hạn', startDate: '2020-01-01', endDate: '2025-12-31', salary: 16000000, status: 'active', signingDate: '2019-12-20', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv009 - Nguyễn Văn An - 12 years
  { id: 'tc019', teacherId: 'gv009', contractNumber: 'HDGV009/2012', type: 'Không xác định thời hạn', startDate: '2012-09-01', endDate: null, salary: 14000000, status: 'active', signingDate: '2012-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf'] },
  { id: 'tc020', teacherId: 'gv009', contractNumber: 'HDGV009/2022', type: 'Xác định thời hạn', startDate: '2022-01-01', endDate: '2026-12-31', salary: 14500000, status: 'active', signingDate: '2021-12-15', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv010 - Trần Thị Bình - 7 years
  { id: 'tc021', teacherId: 'gv010', contractNumber: 'HDGV010/2017', type: 'Thử việc', startDate: '2017-09-01', endDate: '2017-11-30', salary: 9200000, status: 'expired', signingDate: '2017-08-28', attachments: ['hopdong.pdf'] },
  { id: 'tc022', teacherId: 'gv010', contractNumber: 'HDGV010/2017', type: 'Xác định thời hạn', startDate: '2017-12-01', endDate: '2020-11-30', salary: 10500000, status: 'expired', signingDate: '2017-11-25', attachments: ['hopdong.pdf'] },
  { id: 'tc023', teacherId: 'gv010', contractNumber: 'HDGV010/2020', type: 'Xác định thời hạn', startDate: '2020-12-01', endDate: '2025-11-30', salary: 11500000, status: 'active', signingDate: '2020-11-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv011 - Lê Thị Chi - 14 years
  { id: 'tc024', teacherId: 'gv011', contractNumber: 'HDGV011/2011', type: 'Không xác định thời hạn', startDate: '2011-09-01', endDate: null, salary: 14500000, status: 'active', signingDate: '2011-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf'] },
  { id: 'tc025', teacherId: 'gv011', contractNumber: 'HDGV011/2021', type: 'Xác định thời hạn', startDate: '2021-01-01', endDate: '2026-12-31', salary: 15000000, status: 'active', signingDate: '2020-12-15', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv012 - Hoàng Đình Cường - 10 years
  { id: 'tc026', teacherId: 'gv012', contractNumber: 'HDGV012/2014', type: 'Xác định thời hạn', startDate: '2014-09-01', endDate: '2019-08-31', salary: 11500000, status: 'expired', signingDate: '2014-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc027', teacherId: 'gv012', contractNumber: 'HDGV012/2019', type: 'Xác định thời hạn', startDate: '2019-09-01', endDate: '2024-08-31', salary: 12500000, status: 'active', signingDate: '2019-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },
  { id: 'tc028', teacherId: 'gv012', contractNumber: 'HDGV012/2024', type: 'Xác định thời hạn', startDate: '2024-09-01', endDate: '2029-08-31', salary: 13000000, status: 'active', signingDate: '2024-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv013 - Võ Thị Dung - 6 years
  { id: 'tc029', teacherId: 'gv013', contractNumber: 'HDGV013/2018', type: 'Thử việc', startDate: '2018-09-01', endDate: '2018-11-30', salary: 8800000, status: 'expired', signingDate: '2018-08-28', attachments: ['hopdong.pdf'] },
  { id: 'tc030', teacherId: 'gv013', contractNumber: 'HDGV013/2018', type: 'Xác định thời hạn', startDate: '2018-12-01', endDate: '2023-11-30', salary: 10000000, status: 'expired', signingDate: '2018-11-25', attachments: ['hopdong.pdf'] },
  { id: 'tc031', teacherId: 'gv013', contractNumber: 'HDGV013/2023', type: 'Xác định thời hạn', startDate: '2023-12-01', endDate: '2028-11-30', salary: 11000000, status: 'active', signingDate: '2023-11-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv014 - Phạm Văn Dũng - 13 years
  { id: 'tc032', teacherId: 'gv014', contractNumber: 'HDGV014/2012', type: 'Không xác định thời hạn', startDate: '2012-09-01', endDate: null, salary: 14200000, status: 'active', signingDate: '2012-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf'] },
  { id: 'tc033', teacherId: 'gv014', contractNumber: 'HDGV014/2022', type: 'Xác định thời hạn', startDate: '2022-01-01', endDate: '2027-12-31', salary: 14800000, status: 'active', signingDate: '2021-12-15', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv015 - Trịnh Thị Hương - 11 years
  { id: 'tc034', teacherId: 'gv015', contractNumber: 'HDGV015/2013', type: 'Xác định thời hạn', startDate: '2013-09-01', endDate: '2018-08-31', salary: 12000000, status: 'expired', signingDate: '2013-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc035', teacherId: 'gv015', contractNumber: 'HDGV015/2018', type: 'Xác định thời hạn', startDate: '2018-09-01', endDate: '2023-08-31', salary: 13000000, status: 'expired', signingDate: '2018-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc036', teacherId: 'gv015', contractNumber: 'HDGV015/2023', type: 'Xác định thời hạn', startDate: '2023-09-01', endDate: '2028-08-31', salary: 13500000, status: 'active', signingDate: '2023-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv016 - Nguyễn Thị Hoa - 5 years
  { id: 'tc037', teacherId: 'gv016', contractNumber: 'HDGV016/2019', type: 'Thử việc', startDate: '2019-09-01', endDate: '2019-11-30', salary: 8400000, status: 'expired', signingDate: '2019-08-28', attachments: ['hopdong.pdf'] },
  { id: 'tc038', teacherId: 'gv016', contractNumber: 'HDGV016/2019', type: 'Xác định thời hạn', startDate: '2019-12-01', endDate: '2024-11-30', salary: 9500000, status: 'active', signingDate: '2019-11-25', attachments: ['hopdong.pdf'] },
  { id: 'tc039', teacherId: 'gv016', contractNumber: 'HDGV016/2024', type: 'Xác định thời hạn', startDate: '2024-12-01', endDate: '2029-11-30', salary: 10500000, status: 'active', signingDate: '2024-11-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv017 - Lý Văn Minh - 15 years
  { id: 'tc040', teacherId: 'gv017', contractNumber: 'HDGV017/2010', type: 'Không xác định thời hạn', startDate: '2010-09-01', endDate: null, salary: 15000000, status: 'active', signingDate: '2010-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf', 'quyetdinh.pdf'] },
  { id: 'tc041', teacherId: 'gv017', contractNumber: 'HDGV017/2020', type: 'Xác định thời hạn', startDate: '2020-01-01', endDate: '2025-12-31', salary: 15500000, status: 'active', signingDate: '2019-12-20', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv018 - Phan Thị Thu - 9 years
  { id: 'tc042', teacherId: 'gv018', contractNumber: 'HDGV018/2015', type: 'Xác định thời hạn', startDate: '2015-09-01', endDate: '2020-08-31', salary: 11000000, status: 'expired', signingDate: '2015-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc043', teacherId: 'gv018', contractNumber: 'HDGV018/2020', type: 'Xác định thời hạn', startDate: '2020-09-01', endDate: '2025-08-31', salary: 12000000, status: 'active', signingDate: '2020-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },
  { id: 'tc044', teacherId: 'gv018', contractNumber: 'HDGV018/2025', type: 'Xác định thời hạn', startDate: '2025-09-01', endDate: '2030-08-31', salary: 12500000, status: 'active', signingDate: '2025-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv019 - Đặng Văn Sang - 7 years
  { id: 'tc045', teacherId: 'gv019', contractNumber: 'HDGV019/2017', type: 'Thử việc', startDate: '2017-09-01', endDate: '2017-11-30', salary: 9200000, status: 'expired', signingDate: '2017-08-28', attachments: ['hopdong.pdf'] },
  { id: 'tc046', teacherId: 'gv019', contractNumber: 'HDGV019/2017', type: 'Xác định thời hạn', startDate: '2017-12-01', endDate: '2022-11-30', salary: 10500000, status: 'expired', signingDate: '2017-11-25', attachments: ['hopdong.pdf'] },
  { id: 'tc047', teacherId: 'gv019', contractNumber: 'HDGV019/2022', type: 'Xác định thời hạn', startDate: '2022-12-01', endDate: '2027-11-30', salary: 11500000, status: 'active', signingDate: '2022-11-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv020 - Bùi Thị Yến - 11 years
  { id: 'tc048', teacherId: 'gv020', contractNumber: 'HDGV020/2013', type: 'Xác định thời hạn', startDate: '2013-09-01', endDate: '2018-08-31', salary: 12000000, status: 'expired', signingDate: '2013-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc049', teacherId: 'gv020', contractNumber: 'HDGV020/2018', type: 'Xác định thời hạn', startDate: '2018-09-01', endDate: '2023-08-31', salary: 13000000, status: 'active', signingDate: '2018-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },
  { id: 'tc050', teacherId: 'gv020', contractNumber: 'HDGV020/2023', type: 'Xác định thời hạn', startDate: '2023-09-01', endDate: '2028-08-31', salary: 13500000, status: 'active', signingDate: '2023-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv021 - Nguyễn Đức Thắng - 8 years
  { id: 'tc051', teacherId: 'gv021', contractNumber: 'HDGV021/2016', type: 'Xác định thời hạn', startDate: '2016-09-01', endDate: '2021-08-31', salary: 10500000, status: 'expired', signingDate: '2016-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc052', teacherId: 'gv021', contractNumber: 'HDGV021/2021', type: 'Xác định thời hạn', startDate: '2021-09-01', endDate: '2026-08-31', salary: 11500000, status: 'active', signingDate: '2021-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },
  { id: 'tc053', teacherId: 'gv021', contractNumber: 'HDGV021/2026', type: 'Xác định thời hạn', startDate: '2026-09-01', endDate: '2031-08-31', salary: 12000000, status: 'pending', signingDate: '2026-08-25', attachments: ['hopdong.pdf'] },

  // gv022 - Trần Thị Hà - 13 years
  { id: 'tc054', teacherId: 'gv022', contractNumber: 'HDGV022/2012', type: 'Không xác định thời hạn', startDate: '2012-09-01', endDate: null, salary: 14200000, status: 'active', signingDate: '2012-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf'] },
  { id: 'tc055', teacherId: 'gv022', contractNumber: 'HDGV022/2022', type: 'Xác định thời hạn', startDate: '2022-01-01', endDate: '2027-12-31', salary: 14800000, status: 'active', signingDate: '2021-12-15', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv023 - Lê Văn Phong - 6 years
  { id: 'tc056', teacherId: 'gv023', contractNumber: 'HDGV023/2018', type: 'Thử việc', startDate: '2018-09-01', endDate: '2018-11-30', salary: 8800000, status: 'expired', signingDate: '2018-08-28', attachments: ['hopdong.pdf'] },
  { id: 'tc057', teacherId: 'gv023', contractNumber: 'HDGV023/2018', type: 'Xác định thời hạn', startDate: '2018-12-01', endDate: '2023-11-30', salary: 10000000, status: 'expired', signingDate: '2018-11-25', attachments: ['hopdong.pdf'] },
  { id: 'tc058', teacherId: 'gv023', contractNumber: 'HDGV023/2023', type: 'Xác định thời hạn', startDate: '2023-12-01', endDate: '2028-11-30', salary: 11000000, status: 'active', signingDate: '2023-11-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv024 - Võ Minh Tuấn - 12 years
  { id: 'tc059', teacherId: 'gv024', contractNumber: 'HDGV024/2013', type: 'Không xác định thời hạn', startDate: '2013-09-01', endDate: null, salary: 14000000, status: 'active', signingDate: '2013-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf'] },
  { id: 'tc060', teacherId: 'gv024', contractNumber: 'HDGV024/2023', type: 'Xác định thời hạn', startDate: '2023-01-01', endDate: '2028-12-31', salary: 14500000, status: 'active', signingDate: '2022-12-15', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv025 - Đặng Thị Lan - 9 years
  { id: 'tc061', teacherId: 'gv025', contractNumber: 'HDGV025/2015', type: 'Xác định thời hạn', startDate: '2015-09-01', endDate: '2020-08-31', salary: 11000000, status: 'expired', signingDate: '2015-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc062', teacherId: 'gv025', contractNumber: 'HDGV025/2020', type: 'Xác định thời hạn', startDate: '2020-09-01', endDate: '2025-08-31', salary: 12000000, status: 'active', signingDate: '2020-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },
  { id: 'tc063', teacherId: 'gv025', contractNumber: 'HDGV025/2025', type: 'Xác định thời hạn', startDate: '2025-09-01', endDate: '2030-08-31', salary: 12500000, status: 'pending', signingDate: '2025-08-25', attachments: ['hopdong.pdf'] },

  // gv026 - Phạm Hồng Sơn - 10 years
  { id: 'tc064', teacherId: 'gv026', contractNumber: 'HDGV026/2014', type: 'Xác định thời hạn', startDate: '2014-09-01', endDate: '2019-08-31', salary: 11500000, status: 'expired', signingDate: '2014-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc065', teacherId: 'gv026', contractNumber: 'HDGV026/2019', type: 'Xác định thời hạn', startDate: '2019-09-01', endDate: '2024-08-31', salary: 12500000, status: 'active', signingDate: '2019-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },
  { id: 'tc066', teacherId: 'gv026', contractNumber: 'HDGV026/2024', type: 'Xác định thời hạn', startDate: '2024-09-01', endDate: '2029-08-31', salary: 13000000, status: 'active', signingDate: '2024-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv027 - Trịnh Thu Hương - 5 years
  { id: 'tc067', teacherId: 'gv027', contractNumber: 'HDGV027/2019', type: 'Thử việc', startDate: '2019-09-01', endDate: '2019-11-30', salary: 8400000, status: 'expired', signingDate: '2019-08-28', attachments: ['hopdong.pdf'] },
  { id: 'tc068', teacherId: 'gv027', contractNumber: 'HDGV027/2019', type: 'Xác định thời hạn', startDate: '2019-12-01', endDate: '2024-11-30', salary: 9500000, status: 'active', signingDate: '2019-11-25', attachments: ['hopdong.pdf'] },
  { id: 'tc069', teacherId: 'gv027', contractNumber: 'HDGV027/2024', type: 'Xác định thời hạn', startDate: '2024-12-01', endDate: '2029-11-30', salary: 10500000, status: 'pending', signingDate: '2024-11-25', attachments: ['hopdong.pdf'] },

  // gv028 - Nguyễn Văn Hùng - 16 years
  { id: 'tc070', teacherId: 'gv028', contractNumber: 'HDGV028/2009', type: 'Không xác định thời hạn', startDate: '2009-09-01', endDate: null, salary: 15500000, status: 'active', signingDate: '2009-08-25', attachments: ['hopdong.pdf', 'bangcap.pdf', 'quyetdinh.pdf'] },
  { id: 'tc071', teacherId: 'gv028', contractNumber: 'HDGV028/2020', type: 'Xác định thời hạn', startDate: '2020-01-01', endDate: '2025-12-31', salary: 16000000, status: 'active', signingDate: '2019-12-20', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv029 - Lê Thị Hà My - 7 years
  { id: 'tc072', teacherId: 'gv029', contractNumber: 'HDGV029/2017', type: 'Thử việc', startDate: '2017-09-01', endDate: '2017-11-30', salary: 9200000, status: 'expired', signingDate: '2017-08-28', attachments: ['hopdong.pdf'] },
  { id: 'tc073', teacherId: 'gv029', contractNumber: 'HDGV029/2017', type: 'Xác định thời hạn', startDate: '2017-12-01', endDate: '2022-11-30', salary: 10500000, status: 'expired', signingDate: '2017-11-25', attachments: ['hopdong.pdf'] },
  { id: 'tc074', teacherId: 'gv029', contractNumber: 'HDGV029/2022', type: 'Xác định thời hạn', startDate: '2022-12-01', endDate: '2027-11-30', salary: 11500000, status: 'active', signingDate: '2022-11-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },

  // gv030 - Bùi Minh Châu - 8 years
  { id: 'tc075', teacherId: 'gv030', contractNumber: 'HDGV030/2016', type: 'Xác định thời hạn', startDate: '2016-09-01', endDate: '2021-08-31', salary: 10500000, status: 'expired', signingDate: '2016-08-25', attachments: ['hopdong.pdf'] },
  { id: 'tc076', teacherId: 'gv030', contractNumber: 'HDGV030/2021', type: 'Xác định thời hạn', startDate: '2021-09-01', endDate: '2026-08-31', salary: 11500000, status: 'active', signingDate: '2021-08-25', attachments: ['hopdong.pdf', 'phuluc.pdf'] },
  { id: 'tc077', teacherId: 'gv030', contractNumber: 'HDGV030/2026', type: 'Xác định thời hạn', startDate: '2026-09-01', endDate: '2031-08-31', salary: 12000000, status: 'pending', signingDate: '2026-08-25', attachments: ['hopdong.pdf'] },
];

export default mockTeacherContracts;
