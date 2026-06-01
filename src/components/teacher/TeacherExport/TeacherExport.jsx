import Button from '../../ui/Button';
import styles from './TeacherExport.module.css';

const TeacherExport = ({ teachers = [], onExport, selectedCount = 0 }) => {
  const handleExportExcel = () => {
    onExport?.('excel');
  };

  const handleExportPDF = () => {
    onExport?.('pdf');
  };

  const handleExportCSV = () => {
    onExport?.('csv');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Xuất dữ liệu
        </h3>
        {selectedCount > 0 && (
          <span className={styles.selectedCount}>
            Đã chọn: {selectedCount} giáo viên
          </span>
        )}
      </div>

      <div className={styles.content}>
        <p className={styles.description}>
          Chọn định dạng xuất dữ liệu phù hợp với nhu cầu của bạn
        </p>

        <div className={styles.buttonsGrid}>
          <button className={styles.exportBtn} onClick={handleExportExcel}>
            <div className={styles.iconWrapper} style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="16" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <div className={styles.btnContent}>
              <span className={styles.btnTitle}>Excel</span>
              <span className={styles.btnDesc}>.xlsx</span>
            </div>
          </button>

          <button className={styles.exportBtn} onClick={handleExportPDF}>
            <div className={styles.iconWrapper} style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="M9 13h6" />
                <path d="M9 17h6" />
              </svg>
            </div>
            <div className={styles.btnContent}>
              <span className={styles.btnTitle}>PDF</span>
              <span className={styles.btnDesc}>.pdf</span>
            </div>
          </button>

          <button className={styles.exportBtn} onClick={handleExportCSV}>
            <div className={styles.iconWrapper} style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="16" y2="17" />
              </svg>
            </div>
            <div className={styles.btnContent}>
              <span className={styles.btnTitle}>CSV</span>
              <span className={styles.btnDesc}>.csv</span>
            </div>
          </button>
        </div>

        <div className={styles.info}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <span>
            {selectedCount > 0
              ? `Sẽ xuất ${selectedCount} giáo viên đã chọn`
              : `Sẽ xuất tất cả ${teachers.length} giáo viên`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TeacherExport;
