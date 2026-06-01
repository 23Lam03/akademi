import * as XLSX from 'xlsx';
import { useToast } from '../components/common/Toast/ToastContext';

export const exportStudentsExcel = (students, toast) => {
  if (!students || students.length === 0) {
    if (toast) toast('Không có dữ liệu để xuất', { variant: 'warning' });
    return;
  }

  const exportData = students.map((student, index) => ({
    'STT': index + 1,
    'Mã học sinh': student.studentCode,
    'Họ tên': student.fullName,
    'Giới tính': student.gender,
    'Ngày sinh': student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString('vi-VN') : '',
    'Email': student.email,
    'Số điện thoại': student.phone,
    'Lớp': student.className || '',
    'Điểm trung bình': student.averageScore,
    'Tình trạng học phí': student.tuitionStatus === 'paid' ? 'Đã đóng' : student.tuitionStatus === 'partial' ? 'Một phần' : 'Chưa đóng',
    'Trạng thái': student.status === 'active' ? 'Đang học' : student.status === 'suspended' ? 'Tạm nghỉ' : 'Đã tốt nghiệp',
    'Địa chỉ': student.address || '',
    'Ngày nhập học': student.enrollmentDate ? new Date(student.enrollmentDate).toLocaleDateString('vi-VN') : '',
    'Phụ huynh': student.parentName || '',
    'SĐT phụ huynh': student.parentPhone || '',
  }));

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Danh sách học sinh');

  const colWidths = [
    { wch: 5 },
    { wch: 12 },
    { wch: 25 },
    { wch: 10 },
    { wch: 12 },
    { wch: 30 },
    { wch: 15 },
    { wch: 10 },
    { wch: 12 },
    { wch: 18 },
    { wch: 15 },
    { wch: 40 },
    { wch: 15 },
    { wch: 25 },
    { wch: 15 },
  ];
  worksheet['!cols'] = colWidths;

  const fileName = `Danh_sach_hoc_sinh_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);

  if (toast) toast(`Đã xuất ${students.length} học sinh ra file Excel`, { variant: 'success' });
};

export const exportStudentsCSV = (students, toast) => {
  if (!students || students.length === 0) {
    if (toast) toast('Không có dữ liệu để xuất', { variant: 'warning' });
    return;
  }

  const headers = [
    'STT', 'Mã học sinh', 'Họ tên', 'Giới tính', 'Ngày sinh', 'Email',
    'Số điện thoại', 'Lớp', 'Điểm trung bình', 'Tình trạng học phí',
    'Trạng thái', 'Địa chỉ', 'Ngày nhập học', 'Phụ huynh', 'SĐT phụ huynh'
  ];

  const rows = students.map((student, index) => [
    index + 1,
    student.studentCode,
    student.fullName,
    student.gender,
    student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString('vi-VN') : '',
    student.email,
    student.phone,
    student.className || '',
    student.averageScore,
    student.tuitionStatus === 'paid' ? 'Đã đóng' : student.tuitionStatus === 'partial' ? 'Một phần' : 'Chưa đóng',
    student.status === 'active' ? 'Đang học' : student.status === 'suspended' ? 'Tạm nghỉ' : 'Đã tốt nghiệp',
    student.address || '',
    student.enrollmentDate ? new Date(student.enrollmentDate).toLocaleDateString('vi-VN') : '',
    student.parentName || '',
    student.parentPhone || '',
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
  link.download = `Danh_sach_hoc_sinh_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);

  if (toast) toast(`Đã xuất ${students.length} học sinh ra file CSV`, { variant: 'success' });
};

export const exportStudentsPDF = (students, toast) => {
  if (toast) {
    toast('Tính năng xuất PDF đang được phát triển', { variant: 'info' });
  } else {
    console.log('PDF export - Tính năng đang phát triển cho', students?.length || 0, 'học sinh');
    alert('Tính năng xuất PDF đang được phát triển');
  }
};
