// Assignment Export Utilities
// Functions for exporting teaching assignment data to Excel and CSV formats

export const exportAssignmentsExcel = (assignments, teachers, subjects, classes, toast) => {
  try {
    // Map assignments with related data
    const enrichedAssignments = assignments.map(a => {
      const teacher = teachers.find(t => t.id === a.teacherId);
      const subject = subjects.find(s => s.id === a.subjectId);
      const cls = classes.find(c => c.id === a.classId);
      
      return {
        ...a,
        teacherName: teacher?.fullName || a.teacherId,
        teacherCode: teacher?.teacherCode || '',
        subjectName: subject?.subjectName || a.subjectId,
        subjectCode: subject?.subjectCode || '',
        className: cls?.className || a.classId,
        grade: cls?.grade || ''
      };
    });

    const headers = ['Mã GV', 'Giáo viên', 'Mã môn', 'Môn học', 'Lớp', 'Khối', 'Số tiết/tuần', 'Học kỳ', 'Năm học', 'Trạng thái', 'Ghi chú'];
    
    const rows = enrichedAssignments.map(a => [
      a.teacherCode,
      a.teacherName,
      a.subjectCode,
      a.subjectName,
      a.className,
      a.grade,
      a.periodsPerWeek,
      `HK${a.semester}`,
      a.academicYear,
      getStatusLabel(a.status),
      a.notes || ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    downloadFile(csvContent, 'phan_cong_giang_day.csv', 'text/csv;charset=utf-8;');
    
    toast?.('Đã xuất file Excel thành công', { variant: 'success' });
  } catch (error) {
    console.error('Export Excel error:', error);
    toast?.('Xuất file Excel thất bại', { variant: 'danger' });
  }
};

export const exportAssignmentsCSV = (assignments, teachers, subjects, classes, toast) => {
  try {
    // Map assignments with related data
    const enrichedAssignments = assignments.map(a => {
      const teacher = teachers.find(t => t.id === a.teacherId);
      const subject = subjects.find(s => s.id === a.subjectId);
      const cls = classes.find(c => c.id === a.classId);
      
      return {
        ...a,
        teacherName: teacher?.fullName || a.teacherId,
        teacherCode: teacher?.teacherCode || '',
        subjectName: subject?.subjectName || a.subjectId,
        subjectCode: subject?.subjectCode || '',
        className: cls?.className || a.classId,
        grade: cls?.grade || ''
      };
    });

    const headers = ['Mã GV', 'Giáo viên', 'Mã môn', 'Môn học', 'Lớp', 'Khối', 'Số tiết/tuần', 'Học kỳ', 'Năm học', 'Trạng thái', 'Ghi chú'];
    
    const rows = enrichedAssignments.map(a => [
      a.teacherCode,
      a.teacherName,
      a.subjectCode,
      a.subjectName,
      a.className,
      a.grade,
      a.periodsPerWeek,
      a.semester,
      a.academicYear,
      a.status,
      a.notes || ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    // Add BOM for UTF-8 compatibility
    const bom = '\uFEFF';
    downloadFile(bom + csvContent, 'phan_cong_giang_day.csv', 'text/csv;charset=utf-8;');
    
    toast?.('Đã xuất file CSV thành công', { variant: 'success' });
  } catch (error) {
    console.error('Export CSV error:', error);
    toast?.('Xuất file CSV thất bại', { variant: 'danger' });
  }
};

// Helper functions
const getStatusLabel = (status) => {
  const labels = {
    active: 'Đang giảng dạy',
    pending: 'Chờ duyệt',
    completed: 'Hoàn thành'
  };
  return labels[status] || status;
};

const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export default {
  exportAssignmentsExcel,
  exportAssignmentsCSV
};
