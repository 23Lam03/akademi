import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import styles from './Forbidden.module.css';

const Forbidden = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.errorCode}>403</div>
        <div className={styles.iconWrapper}>
          <svg
            className={styles.icon}
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <h1 className={styles.title}>Không có quyền truy cập</h1>
        <p className={styles.message}>
          Bạn không có quyền truy cập trang này. Vui lòng liên hệ quản trị viên nếu bạn cho rằng đây là lỗi.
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

export default Forbidden;
