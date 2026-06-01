import { useState } from 'react';
import { Button } from '../../ui';
import styles from './GradeExport.module.css';

// Icons
const FileExcelIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="8" y1="13" x2="16" y2="13"/>
    <line x1="8" y1="17" x2="16" y2="17"/>
    <line x1="8" y1="9" x2="10" y2="9"/>
  </svg>
);

const FilePdfIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <path d="M9 15v-2h2a1 1 0 0 1 0 2H9z"/>
    <path d="M9 11v6"/>
  </svg>
);

const FileCsvIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="8" y1="13" x2="16" y2="13"/>
    <line x1="8" y1="17" x2="16" y2="17"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const GradeExport = ({
  grades = [],
  students = [],
  subjects = [],
  onExport,
}) => {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Handle export
  const handleExport = async (type) => {
    setIsExporting(true);
    setShowExportMenu(false);

    // Simulate export delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Prepare data for export
    const exportData = grades.map(grade => {
      const student = students.find(s => s.id === grade.studentId) || {};
      const subject = subjects.find(s => s.id === grade.subjectId) || {};

      return {
        'Mã học sinh': grade.studentCode || grade.studentId,
        'Họ tên': grade.studentName || student.fullName,
        'Lớp': grade.className || student.className,
        'Môn học': grade.subjectName || subject.subjectName,
        'Học kỳ': grade.semester,
        'Năm học': grade.academicYear,
        'Điểm miệng': grade.oralScore,
        'Điểm 15 phút 1': grade.fifteenMinScore1,
        'Điểm 15 phút 2': grade.fifteenMinScore2,
        'Điểm 1 tiết 1': grade.onePeriodScore1,
        'Điểm 1 tiết 2': grade.onePeriodScore2,
        'Điểm giữa kỳ': grade.midtermScore,
        'Điểm cuối kỳ': grade.finalScore,
        'Điểm trung bình': grade.averageScore,
        'Xếp loại': grade.letterGrade,
      };
    });

    switch (type) {
      case 'excel':
        exportToExcel(exportData);
        break;
      case 'csv':
        exportToCSV(exportData);
        break;
      case 'pdf':
        exportToPDF(exportData);
        break;
      default:
        break;
    }

    onExport?.(type, exportData);
    setIsExporting(false);
  };

  // Export to Excel (CSV format for simplicity)
  const exportToExcel = (data) => {
    const headers = Object.keys(data[0] || {});
    const csvContent = [
      headers.join(';'),
      ...data.map(row => headers.map(h => row[h] || '').join(';'))
    ].join('\n');

    downloadFile(csvContent, 'diem_hoc_sinh.csv', 'text/csv;charset=utf-8');
  };

  // Export to CSV
  const exportToCSV = (data) => {
    const headers = Object.keys(data[0] || {});
    const csvContent = [
      headers.join(';'),
      ...data.map(row => headers.map(h => `"${row[h] || ''}"`).join(';'))
    ].join('\n');

    downloadFile(csvContent, `diem_hoc_sinh_${new Date().toISOString().split('T')[0]}.csv`, 'text/csv;charset=utf-8');
  };

  // Export to PDF (simplified - just trigger print)
  const exportToPDF = (data) => {
    const content = `
      <html>
        <head>
          <title>Bảng điểm học sinh</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h1 { text-align: center; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background: #f5f5f5; }
          </style>
        </head>
        <body>
          <h1>Bảng điểm học sinh</h1>
          <p>Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}</p>
          <p>Tổng số bản ghi: ${data.length}</p>
        </body>
      </html>
    `;
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  // Download file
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

  return (
    <div className={styles.container}>
      <div className={styles.exportWrapper}>
        <Button
          variant="outline"
          onClick={() => setShowExportMenu(!showExportMenu)}
          disabled={grades.length === 0}
          loading={isExporting}
        >
          <DownloadIcon />
          <span>Xuất dữ liệu</span>
        </Button>

        {showExportMenu && (
          <div className={styles.exportMenu}>
            <button
              className={styles.menuItem}
              onClick={() => handleExport('excel')}
            >
              <FileExcelIcon />
              <span>Xuất Excel (.xlsx)</span>
            </button>
            <button
              className={styles.menuItem}
              onClick={() => handleExport('csv')}
            >
              <FileCsvIcon />
              <span>Xuất CSV (.csv)</span>
            </button>
            <button
              className={styles.menuItem}
              onClick={() => handleExport('pdf')}
            >
              <FilePdfIcon />
              <span>Xuất PDF (.pdf)</span>
            </button>
          </div>
        )}
      </div>

      {grades.length === 0 && (
        <span className={styles.hint}>
          Không có dữ liệu để xuất
        </span>
      )}
    </div>
  );
};

export default GradeExport;
