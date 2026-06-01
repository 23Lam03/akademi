import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { FacilityDetail } from '../../../../components/facilities';
import { mockFacilities } from '../../../../data/mock/mockFacilities';
import styles from './FacilityDetail.module.css';

const FacilityDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [facilities, setFacilities] = useState(mockFacilities);
  const facility = facilities.find(f => f.id === id);

  const handleBack = () => {
    navigate('/admin/facilities');
  };

  const handleEdit = (facility) => {
    navigate(`/admin/facilities/${facility.id}/edit`);
  };

  const handleScheduleMaintenance = (facility) => {
    navigate('/admin/maintenance/create', { state: { facility } });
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
        <FacilityDetail
          facility={facility}
          onBack={handleBack}
          onEdit={handleEdit}
          onScheduleMaintenance={handleScheduleMaintenance}
        />
      </div>
    </AdminLayout>
  );
};

export default FacilityDetailPage;
