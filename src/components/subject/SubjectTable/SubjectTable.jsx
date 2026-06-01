import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../../ui';
import styles from './SubjectTable.module.css';

// Icons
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

const SortAscIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 5v14M5 12l7-7 7 7"/>
  </svg>
);

const SortDescIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 19V5M5 12l7 7 7-7"/>
  </svg>
);

const MoreVerticalIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="1"/>
    <circle cx="12" cy="5" r="1"/>
    <circle cx="12" cy="19" r="1"/>
  </svg>
);

const BookIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const SubjectTable = ({
  subjects,
  onView,
  onEdit,
  onDelete,
  selectedIds,
  onSelect,
  isLoading = false,
  sortConfig = { key: 'subjectCode', direction: 'asc' },
  onSort
}) => {
  const navigate = useNavigate();
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleSort = (key) => {
    if (onSort) {
      onSort(key);
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      onSelect(subjects.map(s => s.id));
    } else {
      onSelect([]);
    }
  };

  const handleSelectRow = (id, checked) => {
    if (checked) {
      onSelect([...selectedIds, id]);
    } else {
      onSelect(selectedIds.filter(sid => sid !== id));
    }
  };

  const handleDropdownClick = (subjectId, e) => {
    e.stopPropagation();
    setActiveDropdown(activeDropdown === subjectId ? null : subjectId);
  };

  const getStatusBadge = (status) => {
    const variants = {
      active: 'success',
      inactive: 'warning',
      archived: 'secondary'
    };
    const labels = {
      active: 'Hoạt động',
      inactive: 'Không hoạt động',
      archived: 'Lưu trữ'
    };
    return <Badge variant={variants[status] || 'secondary'} size="sm">{labels[status] || status}</Badge>;
  };

  const getTypeBadge = (type) => {
    const variants = {
      required: 'primary',
      optional: 'info'
    };
    const labels = {
      required: 'Bắt buộc',
      optional: 'Tự chọn'
    };
    return <Badge variant={variants[type] || 'secondary'} size="sm">{labels[type] || type}</Badge>;
  };

  const getGradeLabel = (grade) => {
    if (!grade) return '-';
    if (Array.isArray(grade)) {
      return grade.map(g => `Khối ${g}`).join(', ');
    }
    return `Khối ${grade}`;
  };

  const sortedSubjects = useMemo(() => {
    if (!sortConfig) return subjects;
    const sorted = [...subjects];
    sorted.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [subjects, sortConfig]);

  if (isLoading) {
    return (
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.checkboxCell}></th>
              <th>Mã môn</th>
              <th>Tên môn</th>
              <th>Số tín chỉ</th>
              <th>Mô tả</th>
              <th>Khối</th>
              <th>Trạng thái</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, idx) => (
              <tr key={idx} className={styles.skeletonRow}>
                <td><div className={styles.skeleton} style={{ width: 20 }}></div></td>
                <td><div className={styles.skeleton} style={{ width: 60 }}></div></td>
                <td><div className={styles.skeleton} style={{ width: 120 }}></div></td>
                <td><div className={styles.skeleton} style={{ width: 40 }}></div></td>
                <td><div className={styles.skeleton} style={{ width: 200 }}></div></td>
                <td><div className={styles.skeleton} style={{ width: 80 }}></div></td>
                <td><div className={styles.skeleton} style={{ width: 80 }}></div></td>
                <td><div className={styles.skeleton} style={{ width: 32 }}></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (subjects.length === 0) {
    return (
      <div className={styles.emptyState}>
        <BookIcon />
        <h3>Không có môn học nào</h3>
        <p>Thử thay đổi bộ lọc hoặc tìm kiếm</p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.checkboxCell}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={sortedSubjects.length > 0 && sortedSubjects.every(s => selectedIds.includes(s.id))}
                onChange={(e) => handleSelectAll(e.target.checked)}
              />
            </th>
            <th
              className={styles.sortable}
              onClick={() => handleSort('subjectCode')}
            >
              Mã môn
              {sortConfig?.key === 'subjectCode' && (
                <span className={styles.sortIcon}>
                  {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                </span>
              )}
            </th>
            <th
              className={styles.sortable}
              onClick={() => handleSort('subjectName')}
            >
              Tên môn
              {sortConfig?.key === 'subjectName' && (
                <span className={styles.sortIcon}>
                  {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                </span>
              )}
            </th>
            <th
              className={styles.sortable}
              onClick={() => handleSort('credits')}
            >
              Số tín chỉ
              {sortConfig?.key === 'credits' && (
                <span className={styles.sortIcon}>
                  {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                </span>
              )}
            </th>
            <th>Mô tả</th>
            <th>Loại</th>
            <th
              className={styles.sortable}
              onClick={() => handleSort('grade')}
            >
              Khối
              {sortConfig?.key === 'grade' && (
                <span className={styles.sortIcon}>
                  {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                </span>
              )}
            </th>
            <th
              className={styles.sortable}
              onClick={() => handleSort('status')}
            >
              Trạng thái
              {sortConfig?.key === 'status' && (
                <span className={styles.sortIcon}>
                  {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                </span>
              )}
            </th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {sortedSubjects.map((subject) => (
            <tr
              key={subject.id}
              className={`${styles.row} ${selectedIds.includes(subject.id) ? styles.selected : ''}`}
              onClick={() => navigate(`/admin/subjects/${subject.id}`)}
            >
              <td className={styles.checkboxCell} onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={selectedIds.includes(subject.id)}
                  onChange={(e) => handleSelectRow(subject.id, e.target.checked)}
                />
              </td>
              <td className={styles.code}>{subject.subjectCode}</td>
              <td>
                <span className={styles.subjectName}>{subject.subjectName}</span>
              </td>
              <td>{subject.credits}</td>
              <td className={styles.description}>
                {subject.description ? (
                  <span title={subject.description}>
                    {subject.description.length > 50
                      ? `${subject.description.substring(0, 50)}...`
                      : subject.description}
                  </span>
                ) : '-'}
              </td>
              <td>{getTypeBadge(subject.type || 'required')}</td>
              <td>{getGradeLabel(subject.grade)}</td>
              <td>{getStatusBadge(subject.status)}</td>
              <td onClick={(e) => e.stopPropagation()}>
                <div className={styles.actions}>
                  <button
                    className={styles.actionBtn}
                    onClick={(e) => handleDropdownClick(subject.id, e)}
                    title="Thêm tùy chọn"
                  >
                    <MoreVerticalIcon />
                  </button>
                  {activeDropdown === subject.id && (
                    <div className={styles.dropdown}>
                      <button
                        className={styles.dropdownItem}
                        onClick={() => {
                          navigate(`/admin/subjects/${subject.id}`);
                          setActiveDropdown(null);
                        }}
                      >
                        <EyeIcon />
                        Xem chi tiết
                      </button>
                      <button
                        className={styles.dropdownItem}
                        onClick={() => {
                          navigate(`/admin/subjects/${subject.id}/edit`);
                          setActiveDropdown(null);
                        }}
                      >
                        <EditIcon />
                        Sửa thông tin
                      </button>
                      <button
                        className={`${styles.dropdownItem} ${styles.danger}`}
                        onClick={() => {
                          onDelete(subject);
                          setActiveDropdown(null);
                        }}
                      >
                        <TrashIcon />
                        Xóa
                      </button>
                    </div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SubjectTable;
