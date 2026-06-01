import { Card } from '../../../../components/ui';
import { useParams } from 'react-router-dom';
import styles from './InventoryDetail.module.css';

const InventoryDetailPage = () => {
  const { id } = useParams();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Chi tiết phiếu kiểm kê - {id}</h1>
      <Card>
        <Card.Body>
          <p>Chi tiết phiếu kiểm kê</p>
        </Card.Body>
      </Card>
    </div>
  );
};

export default InventoryDetailPage;
