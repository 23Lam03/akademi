import { useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../../components/layout/AdminLayout/AdminLayout';
import { Button } from '../../../../../components/ui';
import { mockReceipts } from '../../../../../data/mock/mockReceipts';
import { mockStudents } from '../../../../../data/mock/mockStudents';
import styles from './ReceiptDetail.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const PrintIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

const Icons = {
  cash: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  transfer: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="17 1 21 5 17 9" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  ),
  card: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  ),
  wallet: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
    </svg>
  ),
};

const ReceiptDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const receipt = useMemo(() => {
    return mockReceipts.find(r => r.id === id);
  }, [id]);

  const student = useMemo(() => {
    if (!receipt) return null;
    return mockStudents.find(s => s.id === receipt.studentId);
  }, [receipt]);

  const getMethodIcon = (method) => {
    switch (method) {
      case 'Tiền mặt': return Icons.cash;
      case 'Chuyển khoản': return Icons.transfer;
      case 'Thẻ': return Icons.card;
      case 'Ví điện tử': return Icons.wallet;
      default: return Icons.cash;
    }
  };

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  if (!receipt) {
    return (
      <AdminLayout>
        <div className={styles.notFound}>
          <p>Không tìm thấy biên lai</p>
          <Button onClick={() => navigate('/admin/finance/receipts')}>
            Quay lại
          </Button>
        </div>
      </AdminLayout>
    );
  }

  const MethodIcon = getMethodIcon(receipt.paymentMethod);

  return (
    <AdminLayout>
      <div className={styles.page}>
        <button className={styles.backButton} onClick={() => navigate('/admin/finance/receipts')}>
          <ArrowLeftIcon />
          <span>Quay lại danh sách</span>
        </button>

        <div className={styles.header}>
          <h1 className={styles.title}>Biên lai thu tiền</h1>
        </div>

        <div className={styles.receiptCard}>
          <div className={styles.receiptHeader}>
            <div className={styles.schoolInfo}>
              <div className={styles.schoolLogo}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <h2 className={styles.schoolName}>Trường THPT Akademi</h2>
                <p className={styles.schoolAddress}>123 Đường ABC, Quận 1, TP.HCM</p>
                <p className={styles.schoolPhone}>Điện thoại: (028) 1234 5678</p>
              </div>
            </div>
            <div className={styles.receiptInfo}>
              <h3 className={styles.receiptTitle}>BIÊN LAI THU TIỀN</h3>
              <p className={styles.receiptNumber}>{receipt.receiptNumber}</p>
              <p className={styles.receiptDate}>Ngày: {receipt.paymentDate}</p>
            </div>
          </div>

          <div className={styles.receiptBody}>
            <div className={styles.section}>
              <h4 className={styles.sectionTitle}>Thông tin học sinh</h4>
              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <span className={styles.label}>Họ tên:</span>
                  <span className={styles.value}>{receipt.studentName}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.label}>Mã học sinh:</span>
                  <span className={styles.value}>{receipt.studentCode}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.label}>Lớp:</span>
                  <span className={styles.value}>{receipt.className}</span>
                </div>
              </div>
            </div>

            <div className={styles.section}>
              <h4 className={styles.sectionTitle}>Thông tin thanh toán</h4>
              <div className={styles.paymentDetails}>
                <div className={styles.amountSection}>
                  <span className={styles.amountLabel}>Số tiền:</span>
                  <span className={styles.amountValue}>
                    {receipt.amount.toLocaleString()}đ
                  </span>
                </div>
                <p className={styles.amountInWords}>
                  ({receipt.amountInWords})
                </p>
                <div className={styles.methodRow}>
                  <MethodIcon />
                  <span>{receipt.paymentMethod}</span>
                </div>
              </div>
            </div>

            <div className={styles.section}>
              <h4 className={styles.sectionTitle}>Chi tiết</h4>
              <div className={styles.detailGrid}>
                <div className={styles.infoItem}>
                  <span className={styles.label}>Mã tham chiếu:</span>
                  <span className={styles.value}>{receipt.reference}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.label}>Nội dung:</span>
                  <span className={styles.value}>{receipt.purpose}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.label}>Người thu:</span>
                  <span className={styles.value}>{receipt.receivedBy}</span>
                </div>
              </div>
            </div>

            {receipt.notes && (
              <div className={styles.section}>
                <h4 className={styles.sectionTitle}>Ghi chú</h4>
                <p className={styles.notes}>{receipt.notes}</p>
              </div>
            )}
          </div>

          <div className={styles.receiptFooter}>
            <div className={styles.signatureSection}>
              <p className={styles.signatureLabel}>Người thu tiền</p>
              <div className={styles.signatureBox}>
                <p>{receipt.receivedBy}</p>
              </div>
            </div>
            <div className={styles.signatureSection}>
              <p className={styles.signatureLabel}>Người nộp tiền</p>
              <div className={styles.signatureBox}>
                <p>{receipt.studentName}</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <Button variant="primary" icon={PrintIcon} onClick={handlePrint}>
            In biên lai
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ReceiptDetail;
