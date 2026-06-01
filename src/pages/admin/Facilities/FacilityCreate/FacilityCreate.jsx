import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { FacilityForm } from '../../../../components/facilities';
import { mockFacilities } from '../../../../data/mock/mockFacilities';
import styles from './FacilityCreate.module.css';

const FacilityCreatePage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newFacility = {
      ...data,
      id: `fac${String(mockFacilities.length + 1).padStart(3, '0')}`,
      lastMaintenance: null,
      nextMaintenance: null,
      createdAt: new Date().toISOString().split('T')[0],
    };
    
    console.log('Created facility:', newFacility);
    setIsLoading(false);
    navigate('/admin/facilities');
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Thêm phòng mới</h1>
            <div className={styles.breadcrumb}>
              <span>Trang chủ</span>
              <span className={styles.separator}>/</span>
              <span>Quản trị</span>
              <span className={styles.separator}>/</span>
              <span>Cơ sở vật chất</span>
              <span className={styles.separator}>/</span>
              <span className={styles.current}>Thêm mới</span>
            </div>
          </div>
        </div>

        <div className={styles.formContainer}>
          <FacilityForm
            onSubmit={handleSubmit}
            onCancel={() => navigate('/admin/facilities')}
            isLoading={isLoading}
            mode="create"
          />
        </div>
      </div>
    </AdminLayout>
  );
};

export default FacilityCreatePage;
