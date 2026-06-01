import * as XLSX from 'xlsx';
import { mockStudents } from '../data/mock/mockStudents';
import { mockClassStatistics } from '../data/mock/mockClassStatistics';

export const exportClassesExcel = (classes, toast) => {
  if (!classes || classes.length === 0) {
    if (toast) toast('Không có dữ liệu để xuất', { variant: 'warning' });
    return;
  }

  const exportData = classes.map((classItem, index) => {
    const studentCount = mockStudents.filter(s => s.classId === classItem.id).length;
    const stats = mockClassStatistics.find(
      s => s.classId === classItem.id && s.year === classItem.academicYear
    );
    
    return {
      'STT': index + 1,
      'Mã lớp': classItem.classCode,
      'Tên lớp': classItem.className,
      'Khối': `Khối ${classItem.grade}`,
      'Giáo viên chủ nhiệm': classItem.homeroomTeacherName || '',
      'Sĩ số': studentCount,
      'Phòng học': classItem.room || '',
      'Năm học': classItem.academicYear,
      'Tỷ lệ lấp đầy (%)': stats ? stats.classStrength : '',
      'Điểm trung bình': stats ? stats.avgScore.toFixed(1) : '',
      'Tỷ lệ điểm danh (%)': stats ? stats.attendanceRate.toFixed(1) : '',
      'Trạng thái': classItem.status === 'active' ? 'Hoạt động' : 'Không hoạt động',
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Danh sách lớp học');

  const colWidths = [
    { wch: 5 },
    { wch: 12 },
    { wch: 15 },
    { wch: 10 },
    { wch: 25 },
    { wch: 10 },
    { wch: 12 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
  ];
  worksheet['!cols'] = colWidths;

  const fileName = `Danh_sach_lop_hoc_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);

  if (toast) toast(`Đã xuất ${classes.length} lớp học ra file Excel`, { variant: 'success' });
};

export const exportClassesCSV = (classes, toast) => {
  if (!classes || classes.length === 0) {
    if (toast) toast('Không có dữ liệu để xuất', { variant: 'warning' });
    return;
  }

  const headers = [
    'STT', 'Mã lớp', 'Tên lớp', 'Khối', 'Giáo viên chủ nhiệm',
    'Sĩ số', 'Phòng học', 'Năm học', 'Tỷ lệ lấp đầy (%)',
    'Điểm trung bình', 'Tỷ lệ điểm danh (%)', 'Trạng thái'
  ];

  const rows = classes.map((classItem, index) => {
    const studentCount = mockStudents.filter(s => s.classId === classItem.id).length;
    const stats = mockClassStatistics.find(
      s => s.classId === classItem.id && s.year === classItem.academicYear
    );
    
    return [
      index + 1,
      classItem.classCode,
      classItem.className,
      `Khối ${classItem.grade}`,
      classItem.homeroomTeacherName || '',
      studentCount,
      classItem.room || '',
      classItem.academicYear,
      stats ? stats.classStrength : '',
      stats ? stats.avgScore.toFixed(1) : '',
      stats ? stats.attendanceRate.toFixed(1) : '',
      classItem.status === 'active' ? 'Hoạt động' : 'Không hoạt động',
    ];
  });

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
  link.download = `Danh_sach_lop_hoc_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);

  if (toast) toast(`Đã xuất ${classes.length} lớp học ra file CSV`, { variant: 'success' });
};

export const exportClassesPDF = (classes, toast) => {
  if (toast) {
    toast('Tính năng xuất PDF đang được phát triển', { variant: 'info' });
  } else {
    console.log('PDF export - Tính năng đang phát triển cho', classes?.length || 0, 'lớp học');
    alert('Tính năng xuất PDF đang được phát triển');
  }
};
