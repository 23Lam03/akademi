import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { FacilityForm } from '../../../../components/facilities';
import { mockFacilities } from '../../../../data/mock/mockFacilities';
import styles from './FacilityEdit.module.css';

const FacilityEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [facilities, setFacilities] = useState(mockFacilities);
  const facility = facilities.find(f => f.id === id);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedFacility = {
      ...facility,
      ...data,
    };
    
    setFacilities(facilities.map(f => f.id === id ? updatedFacility : f));
    setIsLoading(false);
    navigate(`/admin/facilities/${id}`);
  };

  if (!facility) {
    return (
      <AdminLayout>
        <div className={styles.container}>
          <div className={styles.notFound}>
            <h2>Không tìm thấy phòng</h2>
            <p>Phòng với ID "{id}" không tồn tại.</p>
            <button onClick={() => navigate('/admin/facilities')} className={styles.backBtn}>
              Quay lại danh sách
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Chỉnh sửa phòng</h1>
            <div className={styles.breadcrumb}>
              <span>Trang chủ</span>
              <span className={styles.separator}>/</span>
              <span>Quản trị</span>
              <span className={styles.separator}>/</span>
              <span>Cơ sở vật chất</span>
              <span className={styles.separator}>/</span>
              <span>{facility.name}</span>
              <span className={styles.separator}>/</span>
              <span className={styles.current}>Chỉnh sửa</span>
            </div>
          </div>
        </div>

        <div className={styles.formContainer}>
          <FacilityForm
            initialData={facility}
            onSubmit={handleSubmit}
            onCancel={() => navigate(`/admin/facilities/${id}`)}
            isLoading={isLoading}
            mode="edit"
          />
        </div>
      </div>
    </AdminLayout>
  );
};

export default FacilityEditPage;
