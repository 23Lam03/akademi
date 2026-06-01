import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import styles from './ServerError.module.css';

const ServerError = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.errorCode}>500</div>
        <div className={styles.iconWrapper}>
          <span className={styles.icon}>⚠️</span>
        </div>
        <h1 className={styles.title}>Lỗi máy chủ</h1>
        <p className={styles.message}>
          Đã xảy ra lỗi phía máy chủ. Vui lòng thử lại sau hoặc liên hệ với bộ phận kỹ thuật.
        </p>
        <div className={styles.actions}>
          <Link to="/">
            <Button>
              Quay về trang chủ
            </Button>
          </Link>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Tải lại trang
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServerError;
