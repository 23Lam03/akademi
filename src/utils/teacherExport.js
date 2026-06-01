import * as XLSX from 'xlsx';

export const exportTeachersExcel = (teachers, toast) => {
  if (!teachers || teachers.length === 0) {
    if (toast) toast('Không có dữ liệu để xuất', { variant: 'warning' });
    return;
  }

  const exportData = teachers.map((teacher, index) => ({
    'STT': index + 1,
    'Mã giáo viên': teacher.teacherCode,
    'Họ tên': teacher.fullName,
    'Giới tính': teacher.gender,
    'Email': teacher.email,
    'Số điện thoại': teacher.phone,
    'Môn dạy': teacher.subjectName || '',
    'Trình độ': teacher.qualification || '',
    'Kinh nghiệm (năm)': teacher.experienceYears,
    'Lương cơ bản': teacher.salary,
    'Địa chỉ': teacher.address || '',
    'Ngày tham gia': teacher.joinDate ? new Date(teacher.joinDate).toLocaleDateString('vi-VN') : '',
    'Trạng thái': teacher.status === 'active' ? 'Đang dạy' : 'Tạm nghỉ',
  }));

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Danh sách giáo viên');

  const colWidths = [
    { wch: 5 },
    { wch: 12 },
    { wch: 25 },
    { wch: 10 },
    { wch: 30 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
    { wch: 12 },
    { wch: 15 },
    { wch: 40 },
    { wch: 15 },
    { wch: 12 },
  ];
  worksheet['!cols'] = colWidths;

  const fileName = `Danh_sach_giao_vien_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);

  if (toast) toast(`Đã xuất ${teachers.length} giáo viên ra file Excel`, { variant: 'success' });
};

export const exportTeachersCSV = (teachers, toast) => {
  if (!teachers || teachers.length === 0) {
    if (toast) toast('Không có dữ liệu để xuất', { variant: 'warning' });
    return;
  }

  const headers = [
    'STT', 'Mã giáo viên', 'Họ tên', 'Giới tính', 'Email',
    'Số điện thoại', 'Môn dạy', 'Trình độ', 'Kinh nghiệm (năm)',
    'Lương cơ bản', 'Địa chỉ', 'Ngày tham gia', 'Trạng thái'
  ];

  const rows = teachers.map((teacher, index) => [
    index + 1,
    teacher.teacherCode,
    teacher.fullName,
    teacher.gender,
    teacher.email,
    teacher.phone,
    teacher.subjectName || '',
    teacher.qualification || '',
    teacher.experienceYears,
    teacher.salary,
    teacher.address || '',
    teacher.joinDate ? new Date(teacher.joinDate).toLocaleDateString('vi-VN') : '',
    teacher.status === 'active' ? 'Đang dạy' : 'Tạm nghỉ',
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => {
      const str = String(cell);
      return str.includes(',') || str.includes('"') || str.includes('\n')
        ? `"${str.replace(/"/g, '""')}"`
        : str;
    }).join(','))
  ].join('\n');

  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `Danh_sach_giao_vien_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);

  if (toast) toast(`Đã xuất ${teachers.length} giáo viên ra file CSV`, { variant: 'success' });
};

export const exportTeachersPDF = (teachers, toast) => {
  if (toast) {
    toast('Tính năng xuất PDF đang được phát triển', { variant: 'info' });
  } else {
    console.log('PDF export - Tính năng đang phát triển cho', teachers?.length || 0, 'giáo viên');
    alert('Tính năng xuất PDF đang được phát triển');
  }
};
