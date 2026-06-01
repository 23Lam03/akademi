import { useState, useRef } from 'react';
import Modal from '../../../../components/common/Modal/Modal';
import { Button } from '../../../../components/ui';
import { mockDigitalLibrary } from '../../../../data/mock/mockDigitalLibrary';
import styles from './UploadFormModal.module.css';

const UploadFormModal = ({
  isOpen,
  onClose,
  onUpload,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    tags: '',
  });

  const categories = [
    { value: 'toan-hoc', label: 'Toán học' },
    { value: 'vat-ly', label: 'Vật lý' },
    { value: 'hoa-hoc', label: 'Hóa học' },
    { value: 'sinh-hoc', label: 'Sinh học' },
    { value: 'ngu-van', label: 'Ngữ văn' },
    { value: 'lich-su', label: 'Lịch sử' },
    { value: 'dia-ly', label: 'Địa lý' },
    { value: 'ngoai-ngu', label: 'Ngoại ngữ' },
    { value: 'tin-hoc', label: 'Tin học' },
    { value: 'gdcd', label: 'GDCD' },
  ];

  const fileTypes = {
    pdf: { accept: '.pdf', label: 'PDF', icon: 'pdf' },
    docx: { accept: '.docx,.doc', label: 'DOCX', icon: 'docx' },
    pptx: { accept: '.pptx,.ppt', label: 'PPTX', icon: 'pptx' },
    video: { accept: '.mp4,.webm,.mov', label: 'Video', icon: 'video' },
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileSelect = (file) => {
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'video/mp4', 'video/webm', 'video/quicktime'];
    
    if (validTypes.includes(file.type) || file.name.endsWith('.pdf') || file.name.endsWith('.docx') || file.name.endsWith('.doc') || file.name.endsWith('.pptx') || file.name.endsWith('.ppt') || file.name.endsWith('.mp4') || file.name.endsWith('.webm') || file.name.endsWith('.mov')) {
      setSelectedFile(file);
    } else {
      alert('Định dạng file không được hỗ trợ. Vui lòng chọn PDF, DOCX, PPTX hoặc Video.');
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedFile) {
      alert('Vui lòng chọn file để tải lên.');
      return;
    }

    if (!formData.title.trim()) {
      alert('Vui lòng nhập tiêu đề.');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Mock upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setUploadProgress(100);
      
      // Get file type
      let fileType = 'pdf';
      if (selectedFile.name.endsWith('.docx') || selectedFile.name.endsWith('.doc')) {
        fileType = 'docx';
      } else if (selectedFile.name.endsWith('.pptx') || selectedFile.name.endsWith('.ppt')) {
        fileType = 'pptx';
      } else if (['.mp4', '.webm', '.mov'].some(ext => selectedFile.name.endsWith(ext))) {
        fileType = 'video';
      }

      onUpload({
        ...formData,
        file: selectedFile,
        type: fileType,
        fileSize: `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB`,
      });

      // Reset form
      setSelectedFile(null);
      setFormData({ title: '', description: '', category: '', tags: '' });
      setUploadProgress(0);
      setIsUploading(false);
      onClose();
    }, 2500);
  };

  const handleClose = () => {
    if (!isUploading) {
      setSelectedFile(null);
      setFormData({ title: '', description: '', category: '', tags: '' });
      setUploadProgress(0);
      onClose();
    }
  };

  const getFileTypeIcon = (filename) => {
    if (filename.endsWith('.pdf')) {
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-danger)" strokeWidth="1.5">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
      );
    }
    if (filename.endsWith('.docx') || filename.endsWith('.doc')) {
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
      );
    }
    if (filename.endsWith('.pptx') || filename.endsWith('.ppt')) {
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-warning)" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="9" y1="9" x2="15" y2="9" />
          <line x1="9" y1="13" x2="15" y2="13" />
        </svg>
      );
    }
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
        <line x1="7" y1="2" x2="7" y2="22" />
        <line x1="17" y1="2" x2="17" y2="22" />
      </svg>
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Tải lên tài liệu"
      size="lg"
      closeOnOverlayClick={!isUploading}
      closeOnEsc={!isUploading}
    >
      <form onSubmit={handleSubmit} className={styles.form}>
        {/* Drop Zone */}
        <div
          className={`${styles.dropZone} ${isDragging ? styles.dragging : ''} ${selectedFile ? styles.hasFile : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleBrowseClick}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx,.doc,.pptx,.ppt,.mp4,.webm,.mov"
            onChange={(e) => e.target.files[0] && handleFileSelect(e.target.files[0])}
            className={styles.fileInput}
          />
          
          {selectedFile ? (
            <div className={styles.filePreview}>
              {getFileTypeIcon(selectedFile.name)}
              <div className={styles.fileInfo}>
                <span className={styles.fileName}>{selectedFile.name}</span>
                <span className={styles.fileSize}>
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>
              {!isUploading && (
                <button
                  type="button"
                  className={styles.removeFile}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFile(null);
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              )}
            </div>
          ) : (
            <div className={styles.dropContent}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <p className={styles.dropTitle}>Kéo thả file vào đây hoặc click để chọn</p>
              <p className={styles.dropHint}>Hỗ trợ: PDF, DOCX, PPTX, Video (MP4, WebM, MOV)</p>
            </div>
          )}
        </div>

        {/* Upload Progress */}
        {isUploading && (
          <div className={styles.progressContainer}>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <span className={styles.progressText}>Đang tải lên... {uploadProgress}%</span>
          </div>
        )}

        {/* Form Fields */}
        <div className={styles.formFields}>
          <Input
            label="Tiêu đề"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Nhập tiêu đề tài liệu"
            required
            disabled={isUploading}
          />

          <Textarea
            label="Mô tả"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Nhập mô tả tài liệu"
            rows={3}
            disabled={isUploading}
          />

          <Select
            label="Danh mục"
            options={categories}
            value={formData.category}
            onChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
            placeholder="Chọn danh mục"
            disabled={isUploading}
          />

          <Input
            label="Tags"
            name="tags"
            value={formData.tags}
            onChange={handleInputChange}
            placeholder="Nhập tags, cách nhau bởi dấu phẩy"
            helper="Ví dụ: toán, giáo trình, đại học"
            disabled={isUploading}
          />
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={isUploading}
          >
            Hủy bỏ
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={!selectedFile || isUploading}
          >
            {isUploading ? 'Đang tải lên...' : 'Tải lên'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UploadFormModal;
