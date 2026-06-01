import Button from '../../ui/Button';
import styles from './StudentExport.module.css';

const StudentExport = ({ students = [], onExport }) => {
  const handleExport = (format) => {
    if (onExport) {
      onExport(format, students);
    } else {
      console.warn('onExport handler not provided');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Xuat du lieu</h3>
        {students.length > 0 && (
          <span className={styles.count}>
            {students.length} hoc sinh duoc chon
          </span>
        )}
      </div>
      <div className={styles.buttons}>
        <button
          className={styles.exportBtn}
          onClick={() => handleExport('excel')}
          title="Xuat Excel"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          <span>Excel</span>
        </button>

        <button
          className={styles.exportBtn}
          onClick={() => handleExport('pdf')}
          title="Xuat PDF"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="M9 15v-2h2a1 1 0 0 1 1 1v0a1 1 0 0 1-1 1H9z" />
            <path d="M13 15h2a1 1 0 0 1 1 1v0a1 1 0 0 1-1 1h-1" />
          </svg>
          <span>PDF</span>
        </button>

        <button
          className={styles.exportBtn}
          onClick={() => handleExport('csv')}
          title="Xuat CSV"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="3" y1="15" x2="21" y2="15" />
            <line x1="9" y1="3" x2="9" y2="21" />
            <line x1="15" y1="3" x2="15" y2="21" />
          </svg>
          <span>CSV</span>
        </button>
      </div>
    </div>
  );
};

export default StudentExport;
