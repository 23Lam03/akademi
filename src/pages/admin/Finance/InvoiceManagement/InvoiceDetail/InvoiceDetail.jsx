import { useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Badge } from '../../../../../components/ui';
import Table from '../../../../../components/common/Table/Table';
import Card from '../../../../../components/ui/Card';
import { mockInvoices } from '../../../../../data/mock/mockInvoices';
import { mockStudents } from '../../../../../data/mock/mockStudents';
import { mockPayments } from '../../../../../data/mock/mockPayments';
import { mockClasses } from '../../../../../data/mock/mockClasses';
import styles from './InvoiceDetail.module.css';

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

const CancelIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="15" y1="9" x2="9" y2="15" />
    <line x1="9" y1="9" x2="15" y2="15" />
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const InvoiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const invoice = useMemo(() => {
    return mockInvoices.find(i => i.id === id);
  }, [id]);

  const student = useMemo(() => {
    if (!invoice) return null;
    return mockStudents.find(s => s.id === invoice.studentId);
  }, [invoice]);

  const relatedPayments = useMemo(() => {
    if (!invoice) return [];
    return mockPayments.filter(p => p.studentId === invoice.studentId && p.status === 'completed');
  }, [invoice]);

  const getStatusConfig = (status) => {
    const config = {
      paid: { variant: 'success', label: 'Đã thanh toán' },
      pending: { variant: 'warning', label: 'Đang chờ' },
      partial: { variant: 'info', label: 'Một phần' },
      overdue: { variant: 'danger', label: 'Quá hạn' },
    };
    return config[status] || { variant: 'default', label: status };
  };

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleCancel = useCallback(() => {
    if (window.confirm('Bạn có chắc muốn hủy hóa đơn này?')) {
      alert('Đã hủy hóa đơn');
    }
  }, []);

  const handleMarkPaid = useCallback(() => {
    alert('Đã ghi nhận thanh toán');
  }, []);

  if (!invoice) {
    return (
      <AdminLayout>
        <div className={styles.notFound}>
          <p>Không tìm thấy hóa đơn</p>
          <Button onClick={() => navigate('/admin/finance/invoices')}>
            Quay lại
          </Button>
        </div>
      </AdminLayout>
    );
  }

  const statusConfig = getStatusConfig(invoice.status);

  return (
    <AdminLayout>
      <div className={styles.page}>
        <button className={styles.backButton} onClick={() => navigate('/admin/finance/invoices')}>
          <ArrowLeftIcon />
          <span>Quay lại danh sách</span>
        </button>

        <div className={styles.header}>
          <h1 className={styles.title}>Chi tiết hóa đơn</h1>
        </div>

        <div className={styles.invoiceCard}>
          <div className={styles.invoiceHeader}>
            <div className={styles.schoolInfo}>
              <div className={styles.schoolLogo}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <h2 className={styles.schoolName}>Trường THPT Akademi</h2>
                <p className={styles.schoolAddress}>123 Đường ABC, Quận 1, TP.HCM</p>
              </div>
            </div>
            <div className={styles.invoiceInfo}>
              <h3 className={styles.invoiceNumber}>{invoice.invoiceNumber}</h3>
              <div className={styles.invoiceMeta}>
                <span>Ngày phát hành: {invoice.issueDate}</span>
                <span>Hạn thanh toán: {invoice.dueDate}</span>
              </div>
              <Badge variant={statusConfig.variant} size="lg">{statusConfig.label}</Badge>
            </div>
          </div>

          <div className={styles.studentSection}>
            <h4 className={styles.sectionTitle}>Thông tin học sinh</h4>
            <div className={styles.studentGrid}>
              <div className={styles.studentItem}>
                <span className={styles.label}>Họ tên:</span>
                <span className={styles.value}>{invoice.studentName}</span>
              </div>
              <div className={styles.studentItem}>
                <span className={styles.label}>Mã học sinh:</span>
                <span className={styles.value}>{invoice.studentCode}</span>
              </div>
              <div className={styles.studentItem}>
                <span className={styles.label}>Lớp:</span>
                <span className={styles.value}>{invoice.className}</span>
              </div>
              <div className={styles.studentItem}>
                <span className={styles.label}>Học kỳ:</span>
                <span className={styles.value}>{invoice.semester}</span>
              </div>
            </div>
          </div>

          <div className={styles.itemsSection}>
            <h4 className={styles.sectionTitle}>Chi tiết hóa đơn</h4>
            <table className={styles.itemsTable}>
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Mô tả</th>
                  <th>Số lượng</th>
                  <th>Đơn giá</th>
                  <th>Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.description}</td>
                    <td>{item.quantity}</td>
                    <td>{item.unitPrice.toLocaleString()}đ</td>
                    <td>{(item.quantity * item.unitPrice).toLocaleString()}đ</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.summarySection}>
            <div className={styles.summaryRow}>
              <span>Tạm tính:</span>
              <span>{invoice.subtotal.toLocaleString()}đ</span>
            </div>
            {invoice.discount > 0 && (
              <div className={`${styles.summaryRow} ${styles.discount}`}>
                <span>Giảm trừ:</span>
                <span>-{invoice.discount.toLocaleString()}đ</span>
              </div>
            )}
            {invoice.tax > 0 && (
              <div className={styles.summaryRow}>
                <span>Thuế:</span>
                <span>{invoice.tax.toLocaleString()}đ</span>
              </div>
            )}
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <span>Tổng cộng:</span>
              <span>{invoice.total.toLocaleString()}đ</span>
            </div>
          </div>

          {invoice.notes && (
            <div className={styles.notesSection}>
              <h4 className={styles.sectionTitle}>Ghi chú</h4>
              <p>{invoice.notes}</p>
            </div>
          )}
        </div>

        {relatedPayments.length > 0 && (
          <Card className={styles.paymentsCard}>
            <h4 className={styles.sectionTitle}>Lịch sử thanh toán</h4>
            <Table
              columns={[
                { key: 'paymentDate', title: 'Ngày', width: '120px' },
                { key: 'amount', title: 'Số tiền', width: '140px', render: (val) => `${val.toLocaleString()}đ` },
                { key: 'paymentMethod', title: 'Phương thức', width: '140px' },
                { key: 'reference', title: 'Mã thanh toán', width: '140px' },
              ]}
              data={relatedPayments}
              emptyText="Chưa có thanh toán nào"
            />
          </Card>
        )}

        <div className={styles.actions}>
          {invoice.status !== 'paid' && (
            <Button variant="primary" icon={CheckIcon} onClick={handleMarkPaid}>
              Ghi nhận thanh toán
            </Button>
          )}
          <Button variant="secondary" icon={PrintIcon} onClick={handlePrint}>
            In hóa đơn
          </Button>
          {invoice.status !== 'paid' && (
            <Button variant="danger" icon={CancelIcon} onClick={handleCancel}>
              Hủy hóa đơn
            </Button>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default InvoiceDetail;
