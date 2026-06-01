import { Card } from '../../ui';
import styles from './FacilityDetail.module.css';

const FacilityDetail = ({ data }) => {
  if (!data) {
    return (
      <Card>
        <div className={styles.empty}>Không có dữ liệu</div>
      </Card>
    );
  }

  return (
    <Card>
      <div className={styles.detail}>
        <h3 className={styles.title}>{data.facilityName}</h3>
        <div className={styles.grid}>
          <div className={styles.item}>
            <span className={styles.label}>Loại</span>
            <span className={styles.value}>{data.type}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Vị trí</span>
            <span className={styles.value}>{data.location}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Sức chứa</span>
            <span className={styles.value}>{data.capacity}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Trạng thái</span>
            <span className={styles.value}>{data.status}</span>
          </div>
        </div>
        {data.description && (
          <div className={styles.description}>
            <span className={styles.label}>Mô tả</span>
            <p>{data.description}</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default FacilityDetail;
