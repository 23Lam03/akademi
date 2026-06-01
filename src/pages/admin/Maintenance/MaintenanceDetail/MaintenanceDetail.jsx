import { Card } from '../../../../components/ui';
import { useParams } from 'react-router-dom';
import styles from './MaintenanceDetail.module.css';

const MaintenanceDetailPage = () => {
  const { id } = useParams();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Chi tiết bảo trì - {id}</h1>
      <Card>
        <Card.Body>
          <p>Chi tiết yêu cầu bảo trì</p>
        </Card.Body>
      </Card>
    </div>
  );
};

export default MaintenanceDetailPage;
