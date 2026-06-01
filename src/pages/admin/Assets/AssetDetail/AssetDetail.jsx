import { Card, Badge } from '../../../../components/ui';
import { useParams } from 'react-router-dom';
import { mockAssets } from '../../../../data/mock/mockAssets';
import styles from './AssetDetail.module.css';

const AssetDetailPage = () => {
  const { id } = useParams();
  const asset = mockAssets.find(a => a.id === id);

  if (!asset) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Không tìm thấy tài sản</h1>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Chi tiết tài sản</h1>
      <Card>
        <Card.Body>
          <div className={styles.detail}>
            <div className={styles.row}>
              <span className={styles.label}>Mã tài sản</span>
              <span className={styles.value}>{asset.assetCode}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Tên tài sản</span>
              <span className={styles.value}>{asset.assetName}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Danh mục</span>
              <span className={styles.value}>{asset.category}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Vị trí</span>
              <span className={styles.value}>{asset.location}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Tình trạng</span>
              <Badge variant={asset.condition === 'Tốt' ? 'success' : 'warning'}>{asset.condition}</Badge>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Giá trị</span>
              <span className={styles.value}>
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(asset.value)}
              </span>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default AssetDetailPage;
