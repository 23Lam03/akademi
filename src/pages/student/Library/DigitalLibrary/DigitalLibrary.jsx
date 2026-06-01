import { useState } from 'react';
import StudentLayout from '../../../../components/layout/StudentLayout/StudentLayout';
import { Card, Badge, Button } from '../../../../components/ui';
import { Pagination } from '../../../../components/common';
import BookReader from '../../../../components/library/BookReader';
import { mockDigitalLibrary } from '../../../../data/mock/mockDigitalLibrary';
import styles from './DigitalLibrary.module.css';

const StudentDigitalLibrary = () => {
  const [documents] = useState(mockDigitalLibrary);
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [isReaderOpen, setIsReaderOpen] = useState(false);

  // Filter documents
  const filteredDocuments = documents.filter((doc) => {
    if (activeFilter === 'all') return true;
    return doc.type === activeFilter;
  });

  // Pagination
  const totalPages = Math.ceil(filteredDocuments.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedDocuments = filteredDocuments.slice(startIndex, endIndex);

  const filterTabs = [
    { id: 'all', label: 'Tất cả', count: documents.length },
    { id: 'pdf', label: 'PDF', count: documents.filter((d) => d.type === 'pdf').length },
    { id: 'docx', label: 'DOCX', count: documents.filter((d) => d.type === 'docx').length },
    { id: 'pptx', label: 'PPTX', count: documents.filter((d) => d.type === 'pptx').length },
    { id: 'video', label: 'Video', count: documents.filter((d) => d.type === 'video').length },
  ];

  const handleView = (doc) => {
    setSelectedDocument(doc);
    setIsReaderOpen(true);
  };

  const handleDownload = (doc) => {
    alert(`Đang tải xuống: ${doc.title}`);
  };

  const getFileTypeIcon = (type) => {
    switch (type) {
      case 'pdf':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
        );
      case 'docx':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <line x1="12" y1="9" x2="8" y2="9" />
          </svg>
        );
      case 'pptx':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="9" y1="9" x2="15" y2="9" />
            <line x1="9" y1="13" x2="15" y2="13" />
            <line x1="9" y1="17" x2="12" y2="17" />
          </svg>
        );
      case 'video':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polygon points="23 7 16 12 23 17 23 7" />
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
          </svg>
        );
      default:
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
            <polyline points="13 2 13 9 20 9" />
          </svg>
        );
    }
  };

  const getFileTypeColor = (type) => {
    switch (type) {
      case 'pdf':
        return 'var(--color-danger)';
      case 'docx':
        return 'var(--color-primary)';
      case 'pptx':
        return 'var(--color-warning)';
      case 'video':
        return 'var(--color-success)';
      default:
        return 'var(--color-gray-500)';
    }
  };

  return (
    <StudentLayout>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Thư viện số</h1>
          <p className={styles.subtitle}>
            Truy cập tài liệu số, video bài giảng và tài liệu học tập
          </p>
        </div>

        {/* Filter Tabs */}
        <div className={styles.filterTabs}>
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.filterTab} ${activeFilter === tab.id ? styles.active : ''}`}
              onClick={() => {
                setActiveFilter(tab.id);
                setCurrentPage(1);
              }}
            >
              {tab.label}
              <span className={styles.filterCount}>{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Document Grid */}
        {paginatedDocuments.length === 0 ? (
          <Card className={styles.emptyState}>
            <Card.Body>
              <div className={styles.emptyContent}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <h3>Không có tài liệu</h3>
                <p>Không có tài liệu nào trong danh mục này</p>
              </div>
            </Card.Body>
          </Card>
        ) : (
          <div className={styles.documentGrid}>
            {paginatedDocuments.map((doc) => (
              <Card key={doc.id} className={styles.documentCard} hoverable>
                <div className={styles.documentCover}>
                  <div 
                    className={styles.iconWrapper}
                    style={{ backgroundColor: `${getFileTypeColor(doc.type)}15` }}
                  >
                    <span style={{ color: getFileTypeColor(doc.type) }}>
                      {getFileTypeIcon(doc.type)}
                    </span>
                  </div>
                  <Badge variant="default" size="sm" className={styles.typeBadge}>
                    {doc.type.toUpperCase()}
                  </Badge>
                </div>
                <Card.Body className={styles.documentContent}>
                  <h3 className={styles.documentTitle}>{doc.title}</h3>
                  <p className={styles.documentDescription}>{doc.description}</p>
                  <div className={styles.documentMeta}>
                    <span className={styles.metaItem}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      {doc.viewCount.toLocaleString()}
                    </span>
                    <span className={styles.metaItem}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      {doc.downloadCount.toLocaleString()}
                    </span>
                    <span className={styles.metaItem}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                      {doc.fileSize}
                    </span>
                  </div>
                  <div className={styles.documentActions}>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleView(doc)}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px' }}>
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      Xem
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleDownload(doc)}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px' }}>
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      Tải
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        {filteredDocuments.length > pageSize && (
          <div className={styles.paginationWrapper}>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              pageSize={pageSize}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setCurrentPage(1);
              }}
              totalItems={filteredDocuments.length}
            />
          </div>
        )}
      </div>

      {/* Book Reader Modal */}
      <BookReader
        isOpen={isReaderOpen}
        onClose={() => setIsReaderOpen(false)}
        item={selectedDocument}
      />
    </StudentLayout>
  );
};

export default StudentDigitalLibrary;
