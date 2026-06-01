import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { FacilityTable, FacilityForm } from '../../../../components/facilities';
import { mockFacilities } from '../../../../data/mock/mockFacilities';
import styles from './FacilityList.module.css';

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const ClassroomIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const ComputerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);

const FlaskIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 3h6v11l4 8H5l4-8V3z"/>
    <line x1="9" y1="3" x2="15" y2="3"/>
  </svg>
);

const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const MicIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
    <line x1="12" y1="19" x2="12" y2="23"/>
    <line x1="8" y1="23" x2="16" y2="23"/>
  </svg>
);

const DumbbellIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6.5 6.5a2 2 0 0 1 0 4H4a2 2 0 0 1 0-4"/>
    <path d="M17.5 6.5h2.5a2 2 0 0 1 0 4h-2.5a2 2 0 0 1 0-4"/>
    <path d="M4 6.5h16"/>
    <path d="M6.5 17.5a2 2 0 0 1 0-4H4a2 2 0 0 1 0 4"/>
    <path d="M17.5 17.5h2.5a2 2 0 0 1 0 4h-2.5a2 2 0 0 1 0-4"/>
    <path d="M4 17.5h16"/>
  </svg>
);

const FacilityListPage = () => {
  const navigate = useNavigate();
  const [facilities, setFacilities] = useState(mockFacilities);
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const stats = useMemo(() => {
    return {
      classroom: facilities.filter(f => f.type === 'classroom').length,
      computer_lab: facilities.filter(f => f.type === 'computer_lab').length,
      laboratory: facilities.filter(f => f.type === 'laboratory').length,
      library: facilities.filter(f => f.type === 'library').length,
      auditorium: facilities.filter(f => f.type === 'auditorium').length,
      gym: facilities.filter(f => f.type === 'gym').length,
    };
  }, [facilities]);

  const facilityTypes = [
    { key: 'classroom', label: 'Phòng học', icon: <ClassroomIcon />, count: stats.classroom, color: '#3B82F6' },
    { key: 'computer_lab', label: 'Phòng máy', icon: <ComputerIcon />, count: stats.computer_lab, color: '#8B5CF6' },
    { key: 'laboratory', label: 'Phòng Lab', icon: <FlaskIcon />, count: stats.laboratory, color: '#10B981' },
    { key: 'library', label: 'Thư viện', icon: <BookIcon />, count: stats.library, color: '#F59E0B' },
    { key: 'auditorium', label: 'Hội trường', icon: <MicIcon />, count: stats.auditorium, color: '#EF4444' },
    { key: 'gym', label: 'Thể chất', icon: <DumbbellIcon />, count: stats.gym, color: '#F97316' },
  ];

  const handleCreate = (data) => {
    const newFacility = {
      ...data,
      id: `fac${String(facilities.length + 1).padStart(3, '0')}`,
      lastMaintenance: null,
      nextMaintenance: null,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setFacilities([newFacility, ...facilities]);
    setShowForm(false);
  };

  const handleView = (facility) => {
    navigate(`/admin/facilities/${facility.id}`);
  };

  const handleEdit = (facility) => {
    navigate(`/admin/facilities/${facility.id}/edit`);
  };

  const handleDelete = (facility) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa phòng "${facility.name}"?`)) {
      setFacilities(facilities.filter(f => f.id !== facility.id));
    }
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý cơ sở vật chất</h1>
            <div className={styles.breadcrumb}>
              <span>Trang chủ</span>
              <span className={styles.separator}>/</span>
              <span>Quản trị</span>
              <span className={styles.separator}>/</span>
              <span className={styles.current}>Cơ sở vật chất</span>
            </div>
          </div>
          <button className={styles.createBtn} onClick={() => setShowForm(true)}>
            <PlusIcon />
            <span>Thêm phòng</span>
          </button>
        </div>

        {/* Facility Type Cards */}
        <div className={styles.typeCards}>
          {facilityTypes.map((type) => (
            <div key={type.key} className={styles.typeCard} style={{ borderColor: type.color }}>
              <div className={styles.typeIcon} style={{ backgroundColor: `${type.color}15`, color: type.color }}>
                {type.icon}
              </div>
              <div className={styles.typeInfo}>
                <span className={styles.typeCount}>{type.count}</span>
                <span className={styles.typeLabel}>{type.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <FacilityTable
          facilities={facilities}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={isLoading}
        />

        {/* Form Modal */}
        {showForm && (
          <FacilityForm
            onSubmit={handleCreate}
            onCancel={() => setShowForm(false)}
            mode="create"
          />
        )}
      </div>
    </AdminLayout>
  );
};

export default FacilityListPage;
