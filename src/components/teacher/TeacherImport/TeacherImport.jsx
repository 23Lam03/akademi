import { useState, useCallback } from 'react';
import Button from '../../ui/Button';
import Modal from '../../common/Modal/Modal';
import styles from './TeacherImport.module.css';

const TeacherImport = ({ isOpen, onClose, onImport, onError }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [previewData, setPreviewData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [validationStatus, setValidationStatus] = useState(null);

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
    return validTypes.includes(file.type) || 
           file.name.endsWith('.xlsx') || 
           file.name.endsWith('.xls') || 
           file.name.endsWith('.csv');
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (validateFile(droppedFile)) {
        handleFile(droppedFile);
      } else {
        onError?.('Vui lòng chọn file có định dạng .xlsx, .xls hoặc .csv');
      }
    }
  }, []);

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        handleFile(selectedFile);
      } else {
        onError?.('Vui lòng chọn file có định dạng .xlsx, .xls hoặc .csv');
      }
    }
  };

  const handleFile = (selectedFile) => {
    setFile(selectedFile);
    setIsLoading(true);
    setValidationStatus(null);

    setTimeout(() => {
      const mockPreview = [
        { teacherCode: 'GV031', fullName: 'Test Teacher 1', email: 'test1@email.com', phone: '0911234031' },
        { teacherCode: 'GV032', fullName: 'Test Teacher 2', email: 'test2@email.com', phone: '0911234032' },
        { teacherCode: 'GV033', fullName: 'Test Teacher 3', email: 'test3@email.com', phone: '0911234033' },
        { teacherCode: 'GV034', fullName: 'Test Teacher 4', email: 'test4@email.com', phone: '0911234034' },
        { teacherCode: 'GV035', fullName: 'Test Teacher 5', email: 'test5@email.com', phone: '0911234035' },
      ];
      setPreviewData(mockPreview);
      setValidationStatus({ valid: true, message: 'File hợp lệ. 5 bản ghi được tìm thấy.' });
      setIsLoading(false);
    }, 1000);
  };

  const handleRemoveFile = () => {
    setFile(null);
    setPreviewData([]);
    setValidationStatus(null);
  };

  const handleImport = () => {
    if (file && validationStatus?.valid) {
      onImport?.(previewData);
      handleClose();
    }
  };

  const handleClose = () => {
    setFile(null);
    setPreviewData([]);
    setValidationStatus(null);
    onClose?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Nhập dữ liệu giáo viên"
      size="lg"
      footer={
        <div className={styles.modalFooter}>
          <Button variant="outline" onClick={handleClose}>
            Hủy
          </Button>
          <Button
            variant="primary"
            onClick={handleImport}
            disabled={!file || !validationStatus?.valid || isLoading}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            Nhập dữ liệu
          </Button>
        </div>
      }
    >
      <div className={styles.content}>
        <div
          className={`${styles.dropzone} ${dragActive ? styles.dropzoneActive : ''} ${file ? styles.dropzoneHasFile : ''}`}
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
            id="file-upload"
          />
          <label htmlFor="file-upload" className={styles.dropzoneLabel}>
            {file ? (
              <>
                <div className={styles.fileIcon}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
                <button
                  type="button"
                  className={styles.removeFileBtn}
                  onClick={(e) => {
                    e.preventDefault();
                    handleRemoveFile();
                  }}
                >
                  Xóa file
                </button>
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
                <span className={styles.dropzoneTitle}>
                  Kéo thả file vào đây hoặc click để chọn
                </span>
                <span className={styles.dropzoneHint}>
                  Hỗ trợ định dạng .xlsx, .xls, .csv
                </span>
              </>
            )}
          </label>
        </div>

        {isLoading && (
          <div className={styles.loadingState}>
            <div className={styles.spinner}></div>
            <span>Đang xử lý file...</span>
          </div>
        )}

        {validationStatus && !isLoading && (
          <div className={`${styles.validationStatus} ${validationStatus.valid ? styles.valid : styles.invalid}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {validationStatus.valid ? (
                <>
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </>
              ) : (
                <>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </>
              )}
            </svg>
            <span>{validationStatus.message}</span>
          </div>
        )}

        {previewData.length > 0 && !isLoading && (
          <div className={styles.previewSection}>
            <h4 className={styles.previewTitle}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Xem trước dữ liệu (5 bản ghi đầu tiên)
            </h4>
            <div className={styles.previewTable}>
              <table>
                <thead>
                  <tr>
                    <th>Mã GV</th>
                    <th>Họ tên</th>
                    <th>Email</th>
                    <th>SĐT</th>
                  </tr>
                </thead>
                <tbody>
                  {previewData.map((row, index) => (
                    <tr key={index}>
                      <td>{row.teacherCode}</td>
                      <td>{row.fullName}</td>
                      <td>{row.email}</td>
                      <td>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default TeacherImport;
