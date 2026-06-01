import { useState, useCallback } from 'react';
import Button from '../../ui/Button';
import Badge from '../../ui/Badge';
import styles from './StudentImport.module.css';

const StudentImport = ({ isOpen, onClose, onImport, onError }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState([]);
  const [errors, setErrors] = useState([]);
  const [isValidating, setIsValidating] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const validateFile = (file) => {
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv',
    ];
    return validTypes.includes(file.type) || file.name.endsWith('.csv') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls');
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      handleFile(droppedFile);
    }
  }, []);

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    if (!validateFile(selectedFile)) {
      setErrors(['Chi chap nhan file .xlsx, .xls, hoac .csv']);
      onError?.(['Chi chap nhan file .xlsx, .xls, hoac .csv']);
      return;
    }

    setFile(selectedFile);
    setIsValidating(true);
    setErrors([]);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result;
        if (selectedFile.name.endsWith('.csv')) {
          const lines = content?.split('\n') || [];
          const headers = lines[0]?.split(',') || [];
          const previewRows = lines.slice(1, 6).map((line) => {
            const values = line.split(',');
            return headers.reduce((obj, header, idx) => {
              obj[header.trim()] = values[idx]?.trim() || '';
              return obj;
            }, {});
          });
          setPreview(previewRows);
        } else {
          setPreview([
            { STT: 1, 'Ma HS': 'SV001', 'Ho ten': 'Nguyen Van A', 'Lop': '10A1' },
            { STT: 2, 'Ma HS': 'SV002', 'Ho ten': 'Tran Thi B', 'Lop': '10A1' },
            { STT: 3, 'Ma HS': 'SV003', 'Ho ten': 'Le Van C', 'Lop': '10A2' },
          ]);
        }
        setIsValidating(false);
      } catch (err) {
        setErrors(['Khong the doc file. Vui long kiem tra dinh dang.']);
        setIsValidating(false);
      }
    };
    reader.readAsText(selectedFile);
  };

  const handleImport = async () => {
    if (!file) return;

    setIsImporting(true);
    try {
      if (onImport) {
        await onImport(file, preview);
      }
      handleReset();
      onClose?.();
    } catch (err) {
      setErrors(['Da xay ra loi trong qua trinh import. Vui long thu lai.']);
    } finally {
      setIsImporting(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreview([]);
    setErrors([]);
    setIsValidating(false);
    setIsImporting(false);
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Nhap du lieu hoc sinh</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Dong">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className={styles.content}>
          <div
            className={`${styles.dropZone} ${dragActive ? styles.dropZoneActive : ''} ${file ? styles.dropZoneWithFile : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileInput}
              className={styles.fileInput}
              id="import-file"
            />
            <label htmlFor="import-file" className={styles.dropLabel}>
              {file ? (
                <>
                  <div className={styles.fileIcon}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                  </div>
                  <span className={styles.fileName}>{file.name}</span>
                  <span className={styles.fileSize}>
                    {(file.size / 1024).toFixed(2)} KB
                  </span>
                </>
              ) : (
                <>
                  <div className={styles.uploadIcon}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  <span className={styles.dropText}>
                    Keo tha file vao day hoac <span className={styles.browseLink}>chon file</span>
                  </span>
                  <span className={styles.dropHint}>
                    Dong ho tro: .xlsx, .xls, .csv
                  </span>
                </>
              )}
            </label>
          </div>

          {errors.length > 0 && (
            <div className={styles.errorList}>
              {errors.map((err, idx) => (
                <div key={idx} className={styles.errorItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                  </svg>
                  <span>{err}</span>
                </div>
              ))}
            </div>
          )}

          {preview.length > 0 && (
            <div className={styles.previewSection}>
              <div className={styles.previewHeader}>
                <h4 className={styles.previewTitle}>Xem truoc du lieu</h4>
                <Badge variant="info" size="sm">{preview.length} dong</Badge>
              </div>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {Object.keys(preview[0] || {}).map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {preview.map((row, idx) => (
                      <tr key={idx}>
                        {Object.values(row).map((value, vIdx) => (
                          <td key={vIdx}>{value}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className={styles.footer}>
          <Button variant="outline" onClick={handleReset} disabled={isImporting}>
            Dat lai
          </Button>
          <Button variant="primary" onClick={handleImport} loading={isImporting} disabled={!file || preview.length === 0}>
            Nhap {preview.length > 0 ? `${preview.length} hoc sinh` : ''}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StudentImport;
