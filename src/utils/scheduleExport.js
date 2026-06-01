// src/utils/scheduleExport.js - Export utilities for schedules

// Helper function to format date
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

// Helper function to escape CSV values
const escapeCSV = (value) => {
  if (value === null || value === undefined) return '';
  const stringValue = String(value);
  if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
};

// Export schedules to Excel (XLSX format - simplified)
export const exportSchedulesExcel = (schedules) => {
  if (!schedules || schedules.length === 0) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  // Create CSV content (Excel can open CSV files)
  const headers = [
    'Mã lịch',
    'Lớp',
    'Môn học',
    'Giáo viên',
    'Phòng',
    'Thứ',
    'Giờ bắt đầu',
    'Giờ kết thúc',
    'Học kỳ',
    'Năm học',
    'Trạng thái'
  ];

  const rows = schedules.map(s => [
    s.id,
    s.className,
    s.subjectName,
    s.teacherName,
    s.room,
    s.dayName,
    s.startTime,
    s.endTime,
    s.semester,
    s.academicYear,
    s.status === 'scheduled' ? 'Đã lên lịch' :
    s.status === 'completed' ? 'Hoàn thành' :
    s.status === 'cancelled' ? 'Đã hủy' : s.status
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(escapeCSV).join(','))
  ].join('\n');

  // Add BOM for UTF-8
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `thoi_khoa_bieu_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
};

// Export schedules to PDF (simplified text format)
export const exportSchedulesPDF = (schedules) => {
  if (!schedules || schedules.length === 0) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  const content = schedules.map((s, index) => 
    `${index + 1}. ${s.className} - ${s.subjectName}
    Giáo viên: ${s.teacherName} | Phòng: ${s.room}
    ${s.dayName} | ${s.startTime} - ${s.endTime}
    ${s.semester} | ${s.academicYear}`
  ).join('\n\n');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Thời khóa biểu</title>
      <style>
        body { font-family: 'Times New Roman', serif; padding: 20px; }
        h1 { text-align: center; color: #333; }
        .schedule { margin-bottom: 15px; padding: 10px; border: 1px solid #ccc; }
        .header { text-align: center; margin-bottom: 30px; }
        @media print { body { print-color-adjust: exact; -webkit-print-color-adjust: exact; } }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>THỜI KHÓA BIỂU</h1>
        <p>Ngày xuất: ${formatDate(new Date().toISOString())}</p>
        <p>Tổng số: ${schedules.length} lịch học</p>
      </div>
      <div class="content">
        ${schedules.map((s, index) => `
          <div class="schedule">
            <strong>${index + 1}. ${s.className} - ${s.subjectName}</strong><br/>
            Giáo viên: ${s.teacherName} | Phòng: ${s.room}<br/>
            ${s.dayName} | ${s.startTime} - ${s.endTime}<br/>
            ${s.semester} | ${s.academicYear}
          </div>
        `).join('')}
      </div>
    </body>
    </html>
  `;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `thoi_khoa_bieu_${new Date().toISOString().split('T')[0]}.html`;
  link.target = '_blank';
  window.open(URL.createObjectURL(blob));
};

// Export schedules to CSV
export const exportSchedulesCSV = (schedules) => {
  if (!schedules || schedules.length === 0) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  const headers = [
    'Mã lịch',
    'Lớp',
    'Mã lớp',
    'Môn học',
    'Mã môn',
    'Giáo viên',
    'Mã GV',
    'Phòng',
    'Thứ',
    'Số thứ tự',
    'Giờ bắt đầu',
    'Giờ kết thúc',
    'Học kỳ',
    'Năm học',
    'Trạng thái'
  ];

  const rows = schedules.map(s => [
    s.id,
    s.className,
    s.classId,
    s.subjectName,
    s.subjectId,
    s.teacherName,
    s.teacherId,
    s.room,
    s.dayName,
    s.dayOfWeek,
    s.startTime,
    s.endTime,
    s.semester,
    s.academicYear,
    s.status
  ]);

  const csvContent = [
    headers.map(escapeCSV).join(','),
    ...rows.map(row => row.map(escapeCSV).join(','))
  ].join('\n');

  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `thoi_khoa_bieu_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
};

// Export schedules to iCalendar format
export const exportScheduleICS = (schedules) => {
  if (!schedules || schedules.length === 0) {
    alert('Không có dữ liệu để xuất');
    return;
  }

  // Helper to convert date to ICS format (YYYYMMDDTHHMMSS)
  const formatICSDate = (dateStr, timeStr) => {
    const date = new Date(dateStr);
    const [hours, minutes] = timeStr.split(':');
    date.setHours(parseInt(hours), parseInt(minutes), 0);
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  // Helper to get day of week for ICS (0=Sunday, 1=Monday, etc.)
  const getICSWeekday = (dayOfWeek) => {
    const map = { 1: 'SU', 2: 'MO', 3: 'TU', 4: 'WE', 5: 'TH', 6: 'FR', 7: 'SA' };
    return map[dayOfWeek] || 'MO';
  };

  // Get the current term dates
  const getTermDates = (schedule) => {
    const year = schedule.academicYear.split('-')[0];
    const startDate = schedule.semester === 'HK1' ? `${year}-09-01` : `${year}-01-15`;
    const endDate = schedule.semester === 'HK1' ? `${year}-12-31` : `${year}-05-31`;
    return { start: startDate, end: endDate };
  };

  let icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Akademi School//Schedule Management//VN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Thời khóa biểu - Akademi School',
    'X-WR-TIMEZONE:Asia/Ho_Chi_Minh'
  ];

  schedules.forEach(schedule => {
    const termDates = getTermDates(schedule);
    
    icsContent.push(
      'BEGIN:VEVENT',
      `UID:${schedule.id}@akademischool.edu.vn`,
      `DTSTAMP:${formatICSDate(new Date().toISOString().split('T')[0], '00:00')}`,
      `DTSTART:${formatICSDate(termDates.start, schedule.startTime)}`,
      `DTEND:${formatICSDate(termDates.start, schedule.endTime)}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${getICSWeekday(schedule.dayOfWeek)};UNTIL=${formatICSDate(termDates.end, '23:59').replace(/Z$/, '')}`,
      `SUMMARY:${schedule.subjectName} - ${schedule.className}`,
      `DESCRIPTION:Lớp: ${schedule.className}\\nGiáo viên: ${schedule.teacherName}\\nPhòng: ${schedule.room}`,
      `LOCATION:Phòng ${schedule.room}, Tòa nhà A`,
      `STATUS:${schedule.status === 'cancelled' ? 'CANCELLED' : 'CONFIRMED'}`,
      `TRANSP:OPAQUE`,
      'END:VEVENT'
    );
  });

  icsContent.push('END:VCALENDAR');

  const blob = new Blob([icsContent.join('\r\n')], { type: 'text/calendar;charset=utf-8;' });
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `thoi_khoa_bieu_${new Date().toISOString().split('T')[0]}.ics`;
  link.click();
  URL.revokeObjectURL(link.href);
};

export default {
  exportSchedulesExcel,
  exportSchedulesPDF,
  exportSchedulesCSV,
  exportScheduleICS
};
