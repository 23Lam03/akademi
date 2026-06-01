import styles from './BookReader.module.css';

const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const FileTextIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const VideoIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <polygon points="23 7 16 12 23 17 23 7"/>
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
  </svg>
);

const PlayIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const ZoomInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    <line x1="11" y1="8" x2="11" y2="14"/>
    <line x1="8" y1="11" x2="14" y2="11"/>
  </svg>
);

const ZoomOutIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    <line x1="8" y1="11" x2="14" y2="11"/>
  </svg>
);

const BookReader = ({ item, isOpen, onClose }) => {
  if (!isOpen || !item) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleDownload = () => {
    console.log('Downloading:', item.fileUrl);
    alert('Đang tải xuống tài liệu...');
  };

  const getFileIcon = () => {
    switch (item.type) {
      case 'video':
        return <VideoIcon />;
      default:
        return <FileTextIcon />;
    }
  };

  const renderContent = () => {
    switch (item.type) {
      case 'video':
        return (
          <div className={styles.videoPlayer}>
            <div className={styles.videoPlaceholder}>
              <VideoIcon />
              <div className={styles.playButton}>
                <PlayIcon />
              </div>
              <p>Trình phát video</p>
              <span className={styles.videoInfo}>
                {item.title} - {item.fileSize ? `${(item.fileSize / (1024 * 1024)).toFixed(2)} MB` : ''}
              </span>
            </div>
          </div>
        );

      case 'pdf':
      case 'docx':
      case 'pptx':
      default:
        return (
          <div className={styles.pdfViewer}>
            <div className={styles.pdfPlaceholder}>
              <FileTextIcon />
              <h3>{item.title}</h3>
              <p className={styles.documentInfo}>
                Loại: {item.type?.toUpperCase()} | {item.pages || 'N/A'} trang
              </p>
              <p className={styles.documentDesc}>{item.description}</p>
              <div className={styles.pdfControls}>
                <button className={styles.pdfControlBtn}>
                  <ZoomInIcon />
                </button>
                <button className={styles.pdfControlBtn}>
                  <ZoomOutIcon />
                </button>
                <button className={styles.pdfControlBtn}>
                  <DownloadIcon />
                </button>
              </div>
              <div className={styles.noticeMessage}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                Đây là chế độ xem trước. Nhấn tải xuống để xem đầy đủ.
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerInfo}>
            {getFileIcon()}
            <div>
              <h2 className={styles.title}>{item.title}</h2>
              <span className={styles.type}>{item.type?.toUpperCase()}</span>
            </div>
          </div>
          <button onClick={onClose} className={styles.closeBtn}>
            <XIcon />
          </button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {renderContent()}
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <div className={styles.meta}>
            <span>Ngày tải lên: {item.uploadDate}</span>
            <span>Lượt xem: {item.viewCount || 0}</span>
            <span>Lượt tải: {item.downloadCount || 0}</span>
          </div>
          <button onClick={handleDownload} className={styles.downloadBtn}>
            <DownloadIcon />
            Tải xuống
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookReader;
