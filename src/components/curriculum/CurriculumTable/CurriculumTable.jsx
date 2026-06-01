import { useMemo } from 'react';
import { Badge } from '../../ui';
import Table from '../../common/Table/Table';
import styles from './CurriculumTable.module.css';

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const BookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const CurriculumTable = ({
  curriculums,
  onView,
  onEdit,
  onDelete,
  loading = false,
  sortConfig,
  onSort
}) => {
  const columns = useMemo(() => [
    {
      key: 'code',
      title: 'Mã',
      width: '100px',
      sortable: true,
    },
    {
      key: 'name',
      title: 'Tên chương trình',
      sortable: true,
      render: (val) => (
        <div className={styles.nameCell}>
          <span className={styles.name}>{val}</span>
        </div>
      )
    },
    {
      key: 'grade',
      title: 'Khối',
      width: '80px',
      sortable: true,
      render: (val) => `Khối ${val}`
    },
    {
      key: 'totalSubjects',
      title: 'Số môn',
      width: '100px',
      sortable: true,
      render: (val) => (
        <div className={styles.subjectCount}>
          <BookIcon />
          <span>{val}</span>
        </div>
      )
    },
    {
      key: 'totalCredits',
      title: 'Số tín chỉ',
      width: '100px',
      sortable: true,
      render: (val) => (
        <span className={styles.credits}>{val} TC</span>
      )
    },
    {
      key: 'academicYear',
      title: 'Năm học',
      width: '130px',
      sortable: true,
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '120px',
      sortable: true,
      render: (val) => {
        const variants = {
          active: 'success',
          draft: 'warning',
          archived: 'secondary'
        };
        const labels = {
          active: 'Đang áp dụng',
          draft: 'Bản nháp',
          archived: 'Đã lưu trữ'
        };
        return <Badge variant={variants[val]} size="sm">{labels[val]}</Badge>;
      }
    },
    {
      key: 'actions',
      title: 'Hành động',
      width: '120px',
      sortable: false,
      render: (_, curriculum) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              onView?.(curriculum);
            }}
            title="Xem chi tiết"
          >
            <EyeIcon />
          </button>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.(curriculum);
            }}
            title="Sửa"
          >
            <EditIcon />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.danger}`}
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(curriculum);
            }}
            title="Xóa"
          >
            <TrashIcon />
          </button>
        </div>
      )
    }
  ], [onView, onEdit, onDelete]);

  return (
    <div className={styles.tableContainer}>
      <Table
        columns={columns}
        data={curriculums}
        sortColumn={sortConfig?.key}
        sortDirection={sortConfig?.direction}
        onSort={onSort}
        loading={loading}
        emptyText="Không có chương trình giảng dạy nào"
        emptyDescription="Thử thay đổi bộ lọc hoặc tạo mới chương trình"
      />
    </div>
  );
};

export default CurriculumTable;
