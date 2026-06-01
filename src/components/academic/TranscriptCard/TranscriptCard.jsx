import styles from './TranscriptCard.module.css';

// Icons
const FileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);

const PrintIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9"/>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <rect x="6" y="14" width="12" height="8"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const TranscriptCard = ({
  transcript = {},
  student = {},
  onPrint,
}) => {
  // Get status badge
  const getStatusBadge = (status) => {
    switch (status) {
      case 'issued':
        return { label: 'Đã phát hành', variant: 'success' };
      case 'pending':
        return { label: 'Đang chờ', variant: 'warning' };
      case 'cancelled':
        return { label: 'Đã hủy', variant: 'danger' };
      default:
        return { label: 'Không xác định', variant: 'default' };
    }
  };

  // Get purpose label
  const getPurposeLabel = (purpose) => {
    switch (purpose) {
      case 'official': return 'Chính thức';
      case 'unofficial': return 'Không chính thức';
      case 'duplicate': return 'Cấp lại';
      default: return purpose;
    }
  };

  // Get letter grade color
  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A': return '#16a34a';
      case 'B': return '#2563eb';
      case 'C': return '#d97706';
      case 'D': return '#dc2626';
      case 'F': return '#b91c1c';
      default: return '#6b7280';
    }
  };

  const statusBadge = getStatusBadge(transcript.status);

  return (
    <div className={styles.card}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.iconWrapper}>
            <FileIcon />
          </div>
          <div className={styles.headerInfo}>
            <h3 className={styles.transcriptNumber}>
              Số: {transcript.transcriptNumber || 'N/A'}
            </h3>
            <span className={styles.issueDate}>
              <CalendarIcon />
              Ngày cấp: {transcript.issueDate ? new Date(transcript.issueDate).toLocaleDateString('vi-VN') : '-'}
            </span>
          </div>
        </div>
        <div className={styles.headerRight}>
          <span className={`${styles.statusBadge} ${styles[statusBadge.variant]}`}>
            {statusBadge.label}
          </span>
          <span className={styles.purpose}>
            Mục đích: {getPurposeLabel(transcript.purpose)}
          </span>
        </div>
      </div>

      {/* Student Info */}
      <div className={styles.studentInfo}>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Học sinh:</span>
          <span className={styles.infoValue}>{student.fullName || transcript.studentName || '-'}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Mã HS:</span>
          <span className={styles.infoValue}>{student.studentCode || transcript.studentCode || '-'}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Lớp:</span>
          <span className={styles.infoValue}>{student.className || transcript.className || '-'}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Năm học:</span>
          <span className={styles.infoValue}>
            {transcript.academicYears?.join(', ') || '-'}
          </span>
        </div>
      </div>

      {/* Semesters */}
      <div className={styles.semesters}>
        {transcript.semesters?.map((sem, index) => (
          <div key={index} className={styles.semesterCard}>
            <h4 className={styles.semesterTitle}>
              {sem.semester} - {sem.academicYear}
              <span className={styles.semesterGpa}>
                GPA: {sem.semesterGpa?.toFixed(2) || '-'}
              </span>
            </h4>
            <div className={styles.subjectsTable}>
              <div className={styles.subjectsHeader}>
                <span className={styles.subjectNameCol}>Môn học</span>
                <span className={styles.subjectScoreCol}>Điểm TB</span>
                <span className={styles.subjectGradeCol}>Loại</span>
              </div>
              {sem.subjects?.slice(0, 6).map((subj, subIndex) => (
                <div key={subIndex} className={styles.subjectRow}>
                  <span className={styles.subjectNameCol}>{subj.name}</span>
                  <span className={styles.subjectScoreCol}>{subj.averageScore?.toFixed(1) || '-'}</span>
                  <span 
                    className={styles.subjectGradeCol}
                    style={{ color: getGradeColor(subj.letterGrade) }}
                  >
                    {subj.letterGrade}
                  </span>
                </div>
              ))}
              {sem.subjects?.length > 6 && (
                <div className={styles.moreSubjects}>
                  +{sem.subjects.length - 6} môn khác
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.footerStats}>
          <div className={styles.footerStat}>
            <span className={styles.footerStatLabel}>GPA chung:</span>
            <span className={styles.footerStatValue}>{transcript.gpa?.toFixed(2) || '-'}</span>
          </div>
          <div className={styles.footerStat}>
            <span className={styles.footerStatLabel}>Xếp hạng:</span>
            <span className={styles.footerStatValue}>#{transcript.ranking || '-'}</span>
          </div>
          <div className={styles.footerStat}>
            <span className={styles.footerStatLabel}>Người cấp:</span>
            <span className={styles.footerStatValue}>{transcript.issuedBy || '-'}</span>
          </div>
        </div>
        <button className={styles.printBtn} onClick={onPrint}>
          <PrintIcon />
          <span>In bảng điểm</span>
        </button>
      </div>
    </div>
  );
};

export default TranscriptCard;
