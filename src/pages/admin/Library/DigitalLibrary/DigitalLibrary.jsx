import { useState } from 'react';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button } from '../../../../components/ui';
import { mockDigitalLibrary } from '../../../../data/mock/mockDigitalLibrary';
import DigitalLibraryTable from '../../../../components/library/DigitalLibraryTable';
import UploadFormModal from './UploadFormModal';
import styles from './DigitalLibrary.module.css';

const DigitalLibrary = () => {
  const [documents, setDocuments] = useState(mockDigitalLibrary);
  const [activeFilter, setActiveFilter] = useState('all');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const filteredDocuments = documents.filter((doc) => {
    if (activeFilter === 'all') return true;
    return doc.type === activeFilter;
  });

  const handleUpload = (data) => {
    const newDoc = {
      id: `dl${String(documents.length + 1).padStart(3, '0')}`,
      ...data,
      views: 0,
      downloads: 0,
      uploadedBy: 'admin',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'active',
    };
    setDocuments([newDoc, ...documents]);
    alert('Tải lên thành công!');
  };

  const handleView = (doc) => {
    setSelectedDocument(doc);
    setIsDetailModalOpen(true);
  };

  const handleEdit = (doc) => {
    alert(`Chỉnh sửa: ${doc.title}`);
  };

  const handleDelete = (doc) => {
    if (window.confirm(`Bạn có chắc muốn xóa tài liệu "${doc.title}"?`)) {
      setDocuments(documents.filter((d) => d.id !== doc.id));
    }
  };

  const filterTabs = [
    { id: 'all', label: 'Tất cả', count: digitalLibraryStats.totalDocuments },
    { id: 'pdf', label: 'PDF', count: digitalLibraryStats.pdfCount },
    { id: 'docx', label: 'DOCX', count: digitalLibraryStats.docxCount },
    { id: 'pptx', label: 'PPTX', count: digitalLibraryStats.pptxCount },
    { id: 'video', label: 'Video', count: digitalLibraryStats.videoCount },
  ];

  return (
    <AdminLayout>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Thư viện số</h1>
            <p className={styles.subtitle}>Quản lý tài liệu số của trường</p>
          </div>
          <Button
            variant="primary"
            onClick={() => setIsUploadModalOpen(true)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            Tải lên
          </Button>
        </div>

        {/* KPI Row */}
        <div className={styles.statsGrid}>
          <StatsCard
            title="Tổng tài liệu"
            value={digitalLibraryStats.totalDocuments}
            color="primary"
            icon={() => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            )}
          />
          <StatsCard
            title="PDF"
            value={digitalLibraryStats.pdfCount}
            color="danger"
            icon={() => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            )}
          />
          <StatsCard
            title="Video"
            value={digitalLibraryStats.videoCount}
            color="success"
            icon={() => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
            )}
          />
          <StatsCard
            title="DOCX/PPTX"
            value={digitalLibraryStats.docxCount + digitalLibraryStats.pptxCount}
            color="warning"
            icon={() => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="9" y1="9" x2="15" y2="9" />
                <line x1="9" y1="13" x2="15" y2="13" />
              </svg>
            )}
          />
        </div>

        {/* Filter Tabs */}
        <div className={styles.filterTabs}>
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.filterTab} ${activeFilter === tab.id ? styles.active : ''}`}
              onClick={() => setActiveFilter(tab.id)}
            >
              {tab.label}
              <span className={styles.filterCount}>{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Table */}
        <div className={styles.tableWrapper}>
          <DigitalLibraryTable
            data={filteredDocuments}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

        {/* Pagination Placeholder */}
        <div className={styles.pagination}>
          <p className={styles.paginationInfo}>
            Hiển thị {filteredDocuments.length} trong {documents.length} tài liệu
          </p>
        </div>
      </div>

      {/* Upload Modal */}
      <UploadFormModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUpload}
      />

      {/* Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={selectedDocument?.title}
        size="lg"
      >
        {selectedDocument && (
          <div className={styles.detailContent}>
            <div className={styles.detailMeta}>
              <span className={styles.detailBadge}>{selectedDocument.type.toUpperCase()}</span>
              <span className={styles.detailSize}>{selectedDocument.fileSize?.toLocaleString()} bytes</span>
            </div>
            <p className={styles.detailDescription}>{selectedDocument.description}</p>
            <div className={styles.detailStats}>
              <div className={styles.detailStat}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <span>{selectedDocument.viewCount?.toLocaleString()} lượt xem</span>
              </div>
              <div className={styles.detailStat}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>{selectedDocument.downloadCount?.toLocaleString()} lượt tải</span>
              </div>
            </div>
            <div className={styles.detailInfo}>
              <div className={styles.detailInfoRow}>
                <span className={styles.detailLabel}>Danh mục:</span>
                <span className={styles.detailValue}>{selectedDocument.category}</span>
              </div>
              <div className={styles.detailInfoRow}>
                <span className={styles.detailLabel}>Ngày tải lên:</span>
                <span className={styles.detailValue}>{selectedDocument.uploadedAt}</span>
              </div>
              <div className={styles.detailInfoRow}>
                <span className={styles.detailLabel}>Tags:</span>
                <span className={styles.detailValue}>{selectedDocument.tags?.join(', ')}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
};

export default DigitalLibrary;
