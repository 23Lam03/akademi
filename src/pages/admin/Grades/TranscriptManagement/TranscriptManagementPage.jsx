import { useState, useMemo, useCallback } from 'react';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Card, Button, Badge, Select, Input } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import Modal from '../../../../components/common/Modal/Modal';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import TranscriptPreviewModal from './TranscriptPreviewModal';
import { mockTranscripts } from '../../../../data/mock/mockTranscripts';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { exportTranscriptPDF } from '../../../../utils/gradeExport';
import styles from './TranscriptManagementPage.module.css';

const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const XCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="15" y1="9" x2="9" y2="15"/>
    <line x1="9" y1="9" x2="15" y2="15"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const PrintIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9"/>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <rect x="6" y="14" width="12" height="8"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const TranscriptManagementPage = () => {
  const [transcripts, setTranscripts] = useState(mockTranscripts);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    academicYear: '',
    status: '',
    purpose: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedTranscript, setSelectedTranscript] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const academicYears = useMemo(() => {
    const years = [...new Set(transcripts.flatMap(t => t.academicYears))];
    return years.sort().reverse();
  }, [transcripts]);

  const studentOptions = useMemo(() => {
    return mockStudents.map(s => ({
      value: s.id,
      label: `${s.fullName} (${s.studentCode})`
    }));
  }, []);

  const statusOptions = [
    { value: '', label: 'Tất cả' },
    { value: 'issued', label: 'Đã cấp' },
    { value: 'pending', label: 'Đang xử lý' },
    { value: 'cancelled', label: 'Bị hủy' }
  ];

  const purposeOptions = [
    { value: '', label: 'Tất cả' },
    { value: 'official', label: 'Chính thức' },
    { value: 'unofficial', label: 'Không chính thức' },
    { value: 'duplicate', label: 'Cấp lại' }
  ];

  const stats = useMemo(() => {
    return {
      total: transcripts.length,
      issued: transcripts.filter(t => t.status === 'issued').length,
      pending: transcripts.filter(t => t.status === 'pending').length,
      cancelled: transcripts.filter(t => t.status === 'cancelled').length
    };
  }, [transcripts]);

  const filteredTranscripts = useMemo(() => {
    let result = [...transcripts];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(t =>
        t.studentName.toLowerCase().includes(search) ||
        t.studentCode.toLowerCase().includes(search) ||
        t.transcriptNumber.toLowerCase().includes(search)
      );
    }

    if (filters.academicYear) {
      result = result.filter(t => t.academicYears.includes(filters.academicYear));
    }

    if (filters.status) {
      result = result.filter(t => t.status === filters.status);
    }

    if (filters.purpose) {
      result = result.filter(t => t.purpose === filters.purpose);
    }

    return result.sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate));
  }, [transcripts, debouncedSearch, filters]);

  const paginatedTranscripts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTranscripts.slice(start, start + pageSize);
  }, [filteredTranscripts, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredTranscripts.length / pageSize);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  }, []);

  const handleSearch = useCallback((value) => {
    setSearchTerm(value);
    const timer = setTimeout(() => {
      setDebouncedSearch(value);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleView = useCallback((transcript) => {
    setSelectedTranscript(transcript);
    setIsPreviewOpen(true);
  }, []);

  const handleExportPDF = useCallback((transcript) => {
    const student = mockStudents.find(s => s.id === transcript.studentId);
    exportTranscriptPDF(transcript, student);
  }, []);

  const handleCancel = useCallback((transcriptId) => {
    setTranscripts(prev => prev.map(t => 
      t.id === transcriptId ? { ...t, status: 'cancelled' } : t
    ));
  }, []);

  const handleIssueNew = useCallback(() => {
    setIsIssueModalOpen(true);
  }, []);

  const handleIssueSubmit = useCallback((formData) => {
    const student = mockStudents.find(s => s.id === formData.studentId);
    const newTranscript = {
      id: `tr${String(transcripts.length + 1).padStart(4, '0')}`,
      studentId: formData.studentId,
      studentName: student?.fullName || '',
      studentCode: student?.studentCode || '',
      className: student?.className || '',
      transcriptNumber: `TK${new Date().getFullYear()}${String(transcripts.length + 1).padStart(5, '0')}`,
      issueDate: new Date().toISOString(),
      purpose: formData.purpose,
      academicYears: formData.academicYears,
      semesters: [],
      gpa: 0,
      ranking: 0,
      status: 'pending',
      issuedBy: 'Admin'
    };

    setTranscripts(prev => [newTranscript, ...prev]);
    setIsIssueModalOpen(false);
  }, [transcripts.length]);

  const columns = useMemo(() => [
    { key: 'transcriptNumber', title: 'Số học bạ', width: '130px' },
    { 
      key: 'studentName', 
      title: 'Học sinh',
      render: (val, record) => (
        <div className={styles.studentCell}>
          <span className={styles.studentName}>{val}</span>
          <span className={styles.studentCode}>{record.studentCode}</span>
        </div>
      )
    },
    { key: 'className', title: 'Lớp', width: '80px' },
    { 
      key: 'academicYears', 
      title: 'Năm học',
      render: (val) => val.join(', ')
    },
    { 
      key: 'issueDate', 
      title: 'Ngày cấp',
      width: '110px',
      render: (val) => new Date(val).toLocaleDateString('vi-VN')
    },
    { 
      key: 'purpose', 
      title: 'Loại',
      width: '100px',
      render: (val) => {
        const labels = { official: 'Chính thức', unofficial: 'Không CT', duplicate: 'Cấp lại' };
        return labels[val] || val;
      }
    },
    { 
      key: 'status', 
      title: 'Trạng thái',
      width: '110px',
      render: (val) => {
        const variants = { issued: 'success', pending: 'warning', cancelled: 'danger' };
        const labels = { issued: 'Đã cấp', pending: 'Đang xử lý', cancelled: 'Bị hủy' };
        return <Badge variant={variants[val]} size="sm">{labels[val]}</Badge>;
      }
    },
    {
      key: 'actions',
      title: 'Hành động',
      width: '150px',
      sortable: false,
      render: (_, record) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleView(record);
            }}
            title="Xem"
          >
            <EyeIcon />
          </button>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleExportPDF(record);
            }}
            title="Xuất PDF"
          >
            <DownloadIcon />
          </button>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              window.print();
            }}
            title="In"
          >
            <PrintIcon />
          </button>
          {record.status !== 'cancelled' && (
            <button
              className={`${styles.actionBtn} ${styles.danger}`}
              onClick={(e) => {
                e.stopPropagation();
                handleCancel(record.id);
              }}
              title="Hủy"
            >
              <XCircleIcon />
            </button>
          )}
        </div>
      )
    }
  ], [handleView, handleExportPDF, handleCancel]);

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Trang chủ', href: '/admin/dashboard' },
        { label: 'Quản trị', href: '/admin' },
        { label: 'Quản lý học bạ' }
      ]}
      title="Quản lý học bạ"
    >
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý học bạ</h1>
            <p className={styles.subtitle}>Quản lý và cấp phát học bạ cho học sinh</p>
          </div>
          <div className={styles.headerRight}>
            <Button variant="secondary" icon={DownloadIcon}>
              Excel
            </Button>
            <Button variant="secondary" icon={DownloadIcon}>
              CSV
            </Button>
            <Button variant="primary" icon={PlusIcon} onClick={handleIssueNew}>
              Cấp học bạ mới
            </Button>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <StatsCard
            title="Tổng học bạ"
            value={stats.total}
            icon={BookIcon}
            color="primary"
          />
          <StatsCard
            title="Đã cấp"
            value={stats.issued}
            icon={CheckCircleIcon}
            color="success"
          />
          <StatsCard
            title="Đang xử lý"
            value={stats.pending}
            icon={ClockIcon}
            color="warning"
          />
          <StatsCard
            title="Bị hủy"
            value={stats.cancelled}
            icon={XCircleIcon}
            color="danger"
          />
        </div>

        <div className={styles.filterBar}>
          <div className={styles.searchWrapper}>
            <Input
              placeholder="Tìm kiếm theo tên, mã HS, số học bạ..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              icon={SearchIcon}
            />
          </div>
          <Select
            placeholder="Năm học"
            options={[{ value: '', label: 'Tất cả năm' }, ...academicYears.map(y => ({ value: y, label: y }))]}
            value={filters.academicYear}
            onChange={(val) => handleFilterChange('academicYear', val)}
          />
          <Select
            placeholder="Trạng thái"
            options={statusOptions}
            value={filters.status}
            onChange={(val) => handleFilterChange('status', val)}
          />
          <Select
            placeholder="Loại"
            options={purposeOptions}
            value={filters.purpose}
            onChange={(val) => handleFilterChange('purpose', val)}
          />
        </div>

        <Card>
          <Card.Body>
            <Table
              columns={columns}
              data={paginatedTranscripts}
              emptyText="Không có học bạ nào"
              emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
              loading={loading}
            />
          </Card.Body>
        </Card>

        {totalPages > 1 && (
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
              totalItems={filteredTranscripts.length}
            />
          </div>
        )}

        <TranscriptPreviewModal
          isOpen={isPreviewOpen}
          onClose={() => {
            setIsPreviewOpen(false);
            setSelectedTranscript(null);
          }}
          transcript={selectedTranscript}
        />

        <Modal
          isOpen={isIssueModalOpen}
          onClose={() => setIsIssueModalOpen(false)}
          title="Cấp học bạ mới"
          size="md"
          centered
        >
          <IssueTranscriptForm
            students={studentOptions}
            academicYears={academicYears}
            onSubmit={handleIssueSubmit}
            onCancel={() => setIsIssueModalOpen(false)}
          />
        </Modal>
      </div>
    </AdminLayout>
  );
};

const IssueTranscriptForm = ({ students, academicYears, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    studentId: '',
    purpose: 'official',
    academicYears: ['2025-2026']
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleToggleYear = (year) => {
    setFormData(prev => ({
      ...prev,
      academicYears: prev.academicYears.includes(year)
        ? prev.academicYears.filter(y => y !== year)
        : [...prev.academicYears, year]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.studentId || formData.academicYears.length === 0) return;
    onSubmit(formData);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label className={styles.label}>Học sinh</label>
        <Select
          placeholder="Chọn học sinh"
          options={students}
          value={formData.studentId}
          onChange={(val) => handleChange('studentId', val)}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Mục đích</label>
        <Select
          options={[
            { value: 'official', label: 'Chính thức' },
            { value: 'unofficial', label: 'Không chính thức' },
            { value: 'duplicate', label: 'Cấp lại' }
          ]}
          value={formData.purpose}
          onChange={(val) => handleChange('purpose', val)}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Năm học</label>
        <div className={styles.yearCheckboxes}>
          {academicYears.map(year => (
            <label key={year} className={styles.checkbox}>
              <input
                type="checkbox"
                checked={formData.academicYears.includes(year)}
                onChange={() => handleToggleYear(year)}
              />
              <span>{year}</span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.formFooter}>
        <Button variant="secondary" onClick={onCancel}>
          Hủy
        </Button>
        <Button 
          variant="primary" 
          type="submit"
          disabled={!formData.studentId || formData.academicYears.length === 0}
        >
          Cấp học bạ
        </Button>
      </div>
    </form>
  );
};

export default TranscriptManagementPage;
