import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import styles from './NotFound.module.css';

const NotFound = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.errorCode}>404</div>
        <div className={styles.iconWrapper}>
          <span className={styles.icon}>🔍</span>
        </div>
        <h1 className={styles.title}>Trang không tìm thấy</h1>
        <p className={styles.message}>
          Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.
        </p>
        <div className={styles.actions}>
          <Link to="/">
            <Button>
              Quay về trang chủ
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
