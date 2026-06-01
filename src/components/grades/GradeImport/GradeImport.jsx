import { useState, useCallback } from 'react';
import { Button } from '../../ui';
import styles from './GradeImport.module.css';

// Icons
const UploadIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

const FileIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const GradeImport = ({
  isOpen,
  onClose,
  onImport,
  isLoading = false,
}) => {
  const [file, setFile] = useState(null);
  const [previewData, setPreviewData] = useState([]);
  const [errors, setErrors] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  // Handle drag events
  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  // Handle file drop
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      processFile(droppedFile);
    }
  }, []);

  // Handle file select
  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      processFile(selectedFile);
    }
  };

  // Process file
  const processFile = (selectedFile) => {
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv',
    ];

    const extension = selectedFile.name.split('.').pop().toLowerCase();
    const validExtensions = ['xlsx', 'xls', 'csv'];

    if (!validExtensions.includes(extension)) {
      setErrors(['Chỉ chấp nhận file .xlsx, .xls, .csv']);
      return;
    }

    setFile(selectedFile);
    setErrors([]);

    // Generate preview data (simulated)
    const previewRows = [
      { studentCode: 'SV001', subjectId: 'toan', oralScore: 8.5, fifteenMinScore1: 7.0, fifteenMinScore2: 8.0, onePeriodScore1: 7.5, onePeriodScore2: 8.5, midtermScore: 8.0, finalScore: 8.5 },
      { studentCode: 'SV002', subjectId: 'van', oralScore: 9.0, fifteenMinScore1: 8.5, fifteenMinScore2: 9.0, onePeriodScore1: 8.0, onePeriodScore2: 9.0, midtermScore: 8.5, finalScore: 9.0 },
      { studentCode: 'SV003', subjectId: 'anh', oralScore: 7.5, fifteenMinScore1: 8.0, fifteenMinScore2: 7.0, onePeriodScore1: 7.0, onePeriodScore2: 8.0, midtermScore: 7.5, finalScore: 8.0 },
      { studentCode: 'SV004', subjectId: 'ly', oralScore: 8.0, fifteenMinScore1: 7.5, fifteenMinScore2: 8.0, onePeriodScore1: 8.0, onePeriodScore2: 7.5, midtermScore: 8.0, finalScore: 8.5 },
      { studentCode: 'SV005', subjectId: 'hoa', oralScore: 7.0, fifteenMinScore1: 7.5, fifteenMinScore2: 8.0, onePeriodScore1: 7.0, onePeriodScore2: 7.5, midtermScore: 7.0, finalScore: 8.0 },
    ];

    setPreviewData(previewRows);
  };

  // Handle import
  const handleImport = () => {
    onImport?.(previewData);
  };

  // Reset state
  const handleClose = () => {
    setFile(null);
    setPreviewData([]);
    setErrors([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>Nhập điểm từ file</h2>
          <button className={styles.closeBtn} onClick={handleClose}>
            <CloseIcon />
          </button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {/* Drop Zone */}
          {!file && (
            <div
              className={`${styles.dropZone} ${isDragging ? styles.dragging : ''}`}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => document.getElementById('fileInput').click()}
            >
              <input
                type="file"
                id="fileInput"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              <UploadIcon />
              <p className={styles.dropText}>
                Kéo thả file vào đây hoặc click để chọn file
              </p>
              <p className={styles.dropHint}>
                Hỗ trợ: .xlsx, .xls, .csv
              </p>
            </div>
          )}

          {/* File Selected */}
          {file && (
            <div className={styles.fileInfo}>
              <div className={styles.fileDetails}>
                <FileIcon />
                <div>
                  <p className={styles.fileName}>{file.name}</p>
                  <p className={styles.fileSize}>
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
              <button
                className={styles.removeBtn}
                onClick={() => {
                  setFile(null);
                  setPreviewData([]);
                }}
              >
                <XIcon />
              </button>
            </div>
          )}

          {/* Errors */}
          {errors.length > 0 && (
            <div className={styles.errors}>
              {errors.map((error, index) => (
                <div key={index} className={styles.errorItem}>
                  <AlertIcon />
                  <span>{error}</span>
                </div>
              ))}
            </div>
          )}

          {/* Preview Table */}
          {previewData.length > 0 && (
            <div className={styles.preview}>
              <h3 className={styles.previewTitle}>
                Xem trước (5 hàng đầu tiên)
              </h3>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Mã HS</th>
                      <th>Môn</th>
                      <th>Miệng</th>
                      <th>15p 1</th>
                      <th>15p 2</th>
                      <th>1 tiết 1</th>
                      <th>1 tiết 2</th>
                      <th>Giữa kỳ</th>
                      <th>Cuối kỳ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.map((row, index) => (
                      <tr key={index}>
                        <td>{row.studentCode}</td>
                        <td>{row.subjectId}</td>
                        <td>{row.oralScore}</td>
                        <td>{row.fifteenMinScore1}</td>
                        <td>{row.fifteenMinScore2}</td>
                        <td>{row.onePeriodScore1}</td>
                        <td>{row.onePeriodScore2}</td>
                        <td>{row.midtermScore}</td>
                        <td>{row.finalScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <Button variant="outline" onClick={handleClose}>
            Hủy
          </Button>
          <Button
            variant="primary"
            onClick={handleImport}
            disabled={!file || isLoading}
            loading={isLoading}
          >
            Nhập dữ liệu
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GradeImport;
