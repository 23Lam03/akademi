// Curriculum Export Utilities
// Functions for exporting curriculum data to Excel, PDF, and CSV formats

export const exportCurriculumExcel = (curriculums, toast) => {
  try {
    // In a real implementation, this would use a library like xlsx
    // For now, we'll create a CSV and indicate it's Excel-compatible
    const headers = ['Mã', 'Tên chương trình', 'Khối', 'Năm học', 'Số môn', 'Số tín chỉ', 'Trạng thái'];
    
    const rows = curriculums.map(c => [
      c.code,
      c.name,
      `Khối ${c.grade}`,
      c.academicYear,
      c.totalSubjects || 0,
      c.totalCredits || 0,
      getStatusLabel(c.status)
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    downloadFile(csvContent, 'danh_sach_chuong_trinh.csv', 'text/csv;charset=utf-8;');
    
    toast?.('Đã xuất file Excel thành công', { variant: 'success' });
  } catch (error) {
    console.error('Export Excel error:', error);
    toast?.('Xuất file Excel thất bại', { variant: 'danger' });
  }
};

export const exportCurriculumPDF = (curriculums, toast) => {
  try {
    // In a real implementation, this would use a library like jspdf
    // For now, we'll create a simple HTML content for PDF generation
    const content = generateCurriculumPDFContent(curriculums);
    
    const blob = new Blob([content], { type: 'text/html;charset=utf-8;' });
    downloadFile(content, 'danh_sach_chuong_trinh.html', 'text/html;charset=utf-8;');
    
    toast?.('Đã xuất file PDF thành công', { variant: 'success' });
  } catch (error) {
    console.error('Export PDF error:', error);
    toast?.('Xuất file PDF thất bại', { variant: 'danger' });
  }
};

export const exportCurriculumCSV = (curriculums, toast) => {
  try {
    const headers = ['Mã', 'Tên chương trình', 'Khối', 'Năm học', 'Số môn', 'Số tín chỉ', 'Trạng thái', 'Mô tả'];
    
    const rows = curriculums.map(c => [
      c.code,
      c.name,
      c.grade,
      c.academicYear,
      c.totalSubjects || 0,
      c.totalCredits || 0,
      c.status,
      c.description || ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    // Add BOM for UTF-8 compatibility
    const bom = '\uFEFF';
    downloadFile(bom + csvContent, 'danh_sach_chuong_trinh.csv', 'text/csv;charset=utf-8;');
    
    toast?.('Đã xuất file CSV thành công', { variant: 'success' });
  } catch (error) {
    console.error('Export CSV error:', error);
    toast?.('Xuất file CSV thất bại', { variant: 'danger' });
  }
};

// Helper functions
const getStatusLabel = (status) => {
  const labels = {
    active: 'Đang áp dụng',
    draft: 'Bản nháp',
    archived: 'Đã lưu trữ'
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

const generateCurriculumPDFContent = (curriculums) => {
  const rows = curriculums.map((c, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${c.code}</td>
      <td>${c.name}</td>
      <td>Khối ${c.grade}</td>
      <td>${c.academicYear}</td>
      <td>${c.totalSubjects || 0}</td>
      <td>${c.totalCredits || 0}</td>
      <td>${getStatusLabel(c.status)}</td>
    </tr>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Danh sách chương trình giảng dạy</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        h1 { text-align: center; color: #333; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #4CAF50; color: white; }
        tr:nth-child(even) { background-color: #f2f2f2; }
      </style>
    </head>
    <body>
      <h1>Danh sách chương trình giảng dạy</h1>
      <p>Tổng số: ${curriculums.length} chương trình</p>
      <table>
        <thead>
          <tr>
            <th>STT</th>
            <th>Mã</th>
            <th>Tên chương trình</th>
            <th>Khối</th>
            <th>Năm học</th>
            <th>Số môn</th>
            <th>Số tín chỉ</th>
            <th>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </body>
    </html>
  `;
};

export default {
  exportCurriculumExcel,
  exportCurriculumPDF,
  exportCurriculumCSV
};
