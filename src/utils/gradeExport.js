/**
 * Grade Export Utilities
 * Functions for exporting grades to Excel, CSV, and PDF formats
 */

/**
 * Export grades to Excel format
 * Uses CSV format for simplicity (actual Excel export would require xlsx library)
 */
export const exportGradesExcel = (grades, students, subjects) => {
  if (!grades || grades.length === 0) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  const headers = [
    'STT',
    'Mã HS',
    'Họ tên',
    'Lớp',
    'Môn học',
    'Học kỳ',
    'Năm học',
    'Điểm miệng',
    'Điểm 15 phút',
    'Điểm 1 tiết 1',
    'Điểm 1 tiết 2',
    'Giữa kỳ',
    'Cuối kỳ',
    'Điểm TB',
    'Xếp loại'
  ];

  const rows = grades.map((grade, index) => [
    index + 1,
    grade.studentCode || '',
    grade.studentName || '',
    grade.className || '',
    grade.subjectName || '',
    grade.semester || '',
    grade.academicYear || '',
    grade.oralScore || '',
    grade.fifteenMinScore1 || '',
    grade.onePeriodScore1 || '',
    grade.onePeriodScore2 || '',
    grade.midtermScore || '',
    grade.finalScore || '',
    grade.averageScore || '',
    grade.letterGrade || ''
  ]);

  downloadFile([headers, ...rows], 'diem_hoc_sinh', 'xlsx');
};

/**
 * Export grades to CSV format
 */
export const exportGradesCSV = (grades, students, subjects) => {
  if (!grades || grades.length === 0) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  const headers = [
    'STT',
    'Mã HS',
    'Họ tên',
    'Lớp',
    'Môn học',
    'Học kỳ',
    'Năm học',
    'Điểm miệng',
    'Điểm 15 phút',
    'Điểm 1 tiết 1',
    'Điểm 1 tiết 2',
    'Giữa kỳ',
    'Cuối kỳ',
    'Điểm TB',
    'Xếp loại'
  ];

  const rows = grades.map((grade, index) => [
    index + 1,
    grade.studentCode || '',
    grade.studentName || '',
    grade.className || '',
    grade.subjectName || '',
    grade.semester || '',
    grade.academicYear || '',
    grade.oralScore || '',
    grade.fifteenMinScore1 || '',
    grade.onePeriodScore1 || '',
    grade.onePeriodScore2 || '',
    grade.midtermScore || '',
    grade.finalScore || '',
    grade.averageScore || '',
    grade.letterGrade || ''
  ]);

  downloadFile([headers, ...rows], 'diem_hoc_sinh', 'csv');
};

/**
 * Export grades to PDF format
 * Uses browser print functionality with custom styling
 */
export const exportGradesPDF = (grades, students, subjects) => {
  if (!grades || grades.length === 0) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  const printContent = generateGradesPrintHTML(grades);
  openPrintWindow(printContent);
};

/**
 * Export report card (phiếu điểm) to PDF
 */
export const exportReportCardPDF = (studentId, semesterResult) => {
  if (!semesterResult) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  const printContent = generateReportCardHTML(studentId, semesterResult);
  openPrintWindow(printContent);
};

/**
 * Export transcript (học bạ) to PDF
 */
export const exportTranscriptPDF = (transcript, student) => {
  if (!transcript) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  const printContent = generateTranscriptHTML(transcript, student);
  openPrintWindow(printContent);
};

/**
 * Export semester summary to Excel
 */
export const exportSemesterSummaryExcel = (semesterResults, semester, academicYear) => {
  if (!semesterResults || semesterResults.length === 0) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  const headers = [
    'STT',
    'Mã HS',
    'Họ tên',
    'Lớp',
    'Điểm TB',
    'Hạnh kiểm',
    'Xếp hạng',
    'Số môn đạt',
    'Số môn không đạt',
    'GPA',
    'Xếp loại'
  ];

  const rows = semesterResults.map((result, index) => [
    index + 1,
    result.studentCode || '',
    result.studentName || '',
    result.className || '',
    result.averageScore || '',
    getConductLabel(result.conduct),
    result.rank || '',
    result.passedSubjects || '',
    result.failedSubjects || '',
    result.gpa || '',
    getAcademicClassification(result.gpa)
  ]);

  const filename = `phieu_diem_${semester}_${academicYear}`.replace(/\//g, '-');
  downloadFile([headers, ...rows], filename, 'xlsx');
};

/**
 * Export class summary report
 */
export const exportClassSummaryExcel = (classStats, academicYear) => {
  if (!classStats || classStats.length === 0) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  const headers = [
    'STT',
    'Mã lớp',
    'Tên lớp',
    'Sĩ số',
    'Điểm TB',
    'Tỷ lệ đạt (%)',
    'Tỷ lệ giỏi (%)',
    'Xếp loại'
  ];

  const rows = classStats.map((stat, index) => [
    index + 1,
    stat.classCode || '',
    stat.className || '',
    stat.totalStudents || 0,
    stat.averageScore || 0,
    stat.passRate || 0,
    stat.excellentRate || 0,
    getAcademicClassification(stat.averageScore)
  ]);

  const filename = `bao_cao_lop_${academicYear}`.replace(/\//g, '-');
  downloadFile([headers, ...rows], filename, 'xlsx');
};

/**
 * Helper function to download file
 */
const downloadFile = (data, filename, format) => {
  let content;
  let mimeType;
  let extension;

  if (format === 'csv') {
    content = data.map((row) => row.join(',')).join('\n');
    mimeType = 'text/csv;charset=utf-8;';
    extension = 'csv';
  } else {
    // XLSX-like format (tab-separated for Excel compatibility)
    content = data.map((row) => row.join('\t')).join('\n');
    mimeType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;';
    extension = 'xlsx';
  }

  const blob = new Blob(['\ufeff', content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.${extension}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Helper function to open print window
 */
const openPrintWindow = (htmlContent) => {
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  } else {
    alert('Vui lòng cho phép popups để in báo cáo');
  }
};

/**
 * Generate grades print HTML
 */
const generateGradesPrintHTML = (grades) => {
  const groupedByStudent = grades.reduce((acc, grade) => {
    const key = grade.studentId;
    if (!acc[key]) {
      acc[key] = {
        student: grade,
        subjects: []
      };
    }
    acc[key].subjects.push(grade);
    return acc;
  }, {});

  let tableRows = '';
  Object.values(groupedByStudent).forEach(({ student, subjects }) => {
    tableRows += `
      <tr>
        <td>${student.studentCode || ''}</td>
        <td>${student.studentName || ''}</td>
        <td>${student.className || ''}</td>
        ${subjects
          .map((s) => `<td>${s.averageScore?.toFixed(1) || '-'}</td>`)
          .join('')}
      </tr>
    `;
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Báo cáo điểm</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h1 { text-align: center; color: #333; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: center; }
        th { background-color: #4a5568; color: white; }
        tr:nth-child(even) { background-color: #f2f2f2; }
        @media print { body { padding: 0; } }
      </style>
    </head>
    <body>
      <h1>BÁO CÁO ĐIỂM HỌC SINH</h1>
      <p style="text-align: center; color: #666;">
        Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}
      </p>
      <table>
        <thead>
          <tr>
            <th>Mã HS</th>
            <th>Họ tên</th>
            <th>Lớp</th>
            ${[...new Set(grades.map((g) => g.subjectName))]
              .map((s) => `<th>${s}</th>`)
              .join('')}
          </tr>
        </thead>
        <tbody>
          ${tableRows}
        </tbody>
      </table>
    </body>
    </html>
  `;
};

/**
 * Generate report card HTML
 */
const generateReportCardHTML = (studentId, semesterResult) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Phiếu điểm</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto; }
        .header { text-align: center; margin-bottom: 30px; }
        .title { font-size: 24px; font-weight: bold; color: #1a56db; }
        .info { margin: 20px 0; }
        .info-row { display: flex; margin: 8px 0; }
        .label { width: 120px; font-weight: bold; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: center; }
        th { background-color: #4a5568; color: white; }
        .summary { margin-top: 20px; text-align: right; }
        @media print { body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="header">
        <h1 class="title">PHIẾU ĐIỂM HỌC KỲ</h1>
        <p>Trường THPT AKADEMI</p>
      </div>
      <div class="info">
        <div class="info-row">
          <span class="label">Họ tên:</span>
          <span>${semesterResult.studentName || ''}</span>
        </div>
        <div class="info-row">
          <span class="label">Mã HS:</span>
          <span>${semesterResult.studentCode || ''}</span>
        </div>
        <div class="info-row">
          <span class="label">Lớp:</span>
          <span>${semesterResult.className || ''}</span>
        </div>
        <div class="info-row">
          <span class="label">Học kỳ:</span>
          <span>${semesterResult.semester || ''}</span>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>STT</th>
            <th>Môn học</th>
            <th>Điểm TB</th>
            <th>Xếp loại</th>
          </tr>
        </thead>
        <tbody>
          ${(semesterResult.subjects || [])
            .map(
              (s, i) => `
            <tr>
              <td>${i + 1}</td>
              <td style="text-align: left;">${s.name || ''}</td>
              <td>${s.averageScore?.toFixed(1) || '-'}</td>
              <td>${s.letterGrade || '-'}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
      <div class="summary">
        <p><strong>Điểm TB: ${semesterResult.averageScore?.toFixed(2) || '-'}</strong></p>
        <p><strong>GPA: ${semesterResult.gpa?.toFixed(2) || '-'}</strong></p>
        <p><strong>Xếp hạng: ${semesterResult.rank || '-'}</strong></p>
      </div>
    </body>
    </html>
  `;
};

/**
 * Generate transcript HTML
 */
const generateTranscriptHTML = (transcript, student) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Học bạ - ${transcript.transcriptNumber}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 30px; max-width: 900px; margin: 0 auto; }
        .header { display: flex; justify-content: space-between; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 20px; }
        .school-info { text-align: left; }
        .transcript-info { text-align: right; }
        .title { font-size: 28px; font-weight: bold; color: #1a56db; margin: 0; }
        .student-info { background: #f5f5f5; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
        .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .semester { margin-bottom: 20px; page-break-inside: avoid; }
        .semester-title { font-size: 16px; font-weight: bold; color: #1a56db; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ddd; padding: 8px; }
        th { background: #e5e7eb; }
        .footer { margin-top: 30px; display: flex; justify-content: space-between; }
        .signature { text-align: center; min-width: 200px; }
        @media print { body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="school-info">
          <h2>TRƯỜNG THPT AKADEMI</h2>
          <p>123 Đường ABC, Quận 1, TP.HCM</p>
        </div>
        <div class="transcript-info">
          <h1 class="title">HỌC BẠ</h1>
          <p>Số: ${transcript.transcriptNumber}</p>
        </div>
      </div>
      <div class="student-info">
        <div class="info-grid">
          <div><strong>Họ tên:</strong> ${transcript.studentName || ''}</div>
          <div><strong>Mã HS:</strong> ${transcript.studentCode || ''}</div>
          <div><strong>Lớp:</strong> ${transcript.className || ''}</div>
          <div><strong>Năm học:</strong> ${(transcript.academicYears || []).join(', ')}</div>
        </div>
      </div>
      ${(transcript.semesters || [])
        .map(
          (sem) => `
        <div class="semester">
          <h3 class="semester-title">${sem.semester} - ${sem.academicYear} (GPA: ${sem.semesterGpa?.toFixed(2) || '-'})</h3>
          <table>
            <thead>
              <tr>
                <th>STT</th>
                <th>Môn học</th>
                <th>Điểm TB</th>
                <th>Xếp loại</th>
              </tr>
            </thead>
            <tbody>
              ${(sem.subjects || [])
                .map(
                  (s, i) => `
                  <tr>
                    <td>${i + 1}</td>
                    <td style="text-align: left;">${s.name || ''}</td>
                    <td>${s.averageScore?.toFixed(1) || '-'}</td>
                    <td>${s.letterGrade || '-'}</td>
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `
        )
        .join('')}
      <div class="footer">
        <div class="signature">
          <p>Người ký</p>
          <p><strong>${transcript.issuedBy || 'Admin'}</strong></p>
        </div>
        <div class="summary">
          <p><strong>GPA Tích lũy: ${transcript.gpa?.toFixed(2) || '-'}</strong></p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Import helper functions from gpaCalculator
const getConductLabel = (conduct) => {
  const labels = {
    tot: 'Tốt',
    kha: 'Khá',
    tb: 'Trung bình',
    yeu: 'Yếu'
  };
  return labels[conduct] || conduct;
};

const getAcademicClassification = (gpa) => {
  if (gpa >= 9) return 'Xuất sắc';
  if (gpa >= 8) return 'Giỏi';
  if (gpa >= 6.5) return 'Khá';
  if (gpa >= 5) return 'Trung bình';
  return 'Yếu';
};
