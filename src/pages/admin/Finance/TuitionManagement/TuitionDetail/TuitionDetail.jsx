import { useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Badge } from '../../../../../components/ui';
import Table from '../../../../../components/common/Table/Table';
import Card from '../../../../../components/ui/Card';
import { mockStudents } from '../../../../../data/mock/mockStudents';
import { mockTuition } from '../../../../../data/mock/mockTuition';
import { mockPayments } from '../../../../../data/mock/mockPayments';
import { mockClasses } from '../../../../../data/mock/mockClasses';
import styles from './TuitionDetail.module.css';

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

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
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

const TuitionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = useMemo(() => {
    return mockStudents.find(s => s.id === id);
  }, [id]);

  const studentClass = useMemo(() => {
    if (!student) return null;
    return mockClasses.find(c => c.className === student.className);
  }, [student]);

  const tuitionBreakdown = useMemo(() => {
    if (!student) return null;
    const studentTuitions = mockTuition.filter(t => t.studentId === student.id);
    const totalAmount = studentTuitions.reduce((sum, t) => sum + t.amount, 0);
    const paidAmount = studentTuitions.filter(t => t.status === 'paid').reduce((sum, t) => sum + t.amount, 0);

    return {
      tuitionAmount: Math.round(totalAmount * 0.8),
      facilityFee: Math.round(totalAmount * 0.13),
      libraryFee: Math.round(totalAmount * 0.03),
      activityFee: Math.round(totalAmount * 0.02),
      otherFee: Math.round(totalAmount * 0.02),
      scholarship: 100000,
      discount: 0,
      total: totalAmount,
      paid: paidAmount,
      remaining: totalAmount - paidAmount,
    };
  }, [student]);

  const paymentHistory = useMemo(() => {
    if (!student) return [];
    return mockPayments
      .filter(p => p.studentId === student.id && p.status === 'completed')
      .map(p => ({
        id: p.id,
        date: p.paymentDate,
        amount: p.amount,
        method: p.paymentMethod,
        status: p.status,
        reference: p.reference,
      }));
  }, [student]);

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

  const handleSendReminder = useCallback(() => {
    alert('Đã gửi nhắc nợ cho phụ huynh');
  }, []);

  if (!student) {
    return (
      <AdminLayout>
        <div className={styles.notFound}>
          <p>Không tìm thấy thông tin học sinh</p>
          <Button onClick={() => navigate('/admin/finance/tuition')}>
            Quay lại
          </Button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className={styles.page}>
        <button className={styles.backButton} onClick={() => navigate('/admin/finance/tuition')}>
          <ArrowLeftIcon />
          <span>Quay lại danh sách</span>
        </button>

        <div className={styles.header}>
          <h1 className={styles.title}>Chi tiết học phí</h1>
        </div>

        <div className={styles.grid}>
          <Card className={styles.studentCard}>
            <div className={styles.studentInfo}>
              <div className={styles.avatar}>
                {student.fullName.charAt(0)}
              </div>
              <div className={styles.studentDetails}>
                <h2 className={styles.studentName}>{student.fullName}</h2>
                <p className={styles.studentCode}>Mã HS: {student.studentCode}</p>
                <p className={styles.studentClass}>
                  Lớp: {student.className} - {studentClass?.academicYear || '2025-2026'}
                </p>
              </div>
            </div>
          </Card>

          <Card className={styles.summaryCard}>
            <div className={styles.summaryGrid}>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Tổng tiền</span>
                <span className={styles.summaryValue}>
                  {tuitionBreakdown?.total.toLocaleString()}đ
                </span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Đã đóng</span>
                <span className={`${styles.summaryValue} ${styles.paid}`}>
                  {tuitionBreakdown?.paid.toLocaleString()}đ
                </span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Còn nợ</span>
                <span className={`${styles.summaryValue} ${styles.remaining}`}>
                  {tuitionBreakdown?.remaining.toLocaleString()}đ
                </span>
              </div>
            </div>
            <div className={styles.progressWrapper}>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: `${tuitionBreakdown?.total > 0
                      ? (tuitionBreakdown.paid / tuitionBreakdown.total) * 100
                      : 0}%`
                  }}
                />
              </div>
              <span className={styles.progressText}>
                {tuitionBreakdown?.total > 0
                  ? Math.round((tuitionBreakdown.paid / tuitionBreakdown.total) * 100)
                  : 0}%
              </span>
            </div>
          </Card>
        </div>

        <Card className={styles.breakdownCard}>
          <h3 className={styles.cardTitle}>Chi tiết học phí</h3>
          <div className={styles.breakdownList}>
            <div className={styles.breakdownItem}>
              <span>Học phí chính</span>
              <span>{tuitionBreakdown?.tuitionAmount.toLocaleString()}đ</span>
            </div>
            <div className={styles.breakdownItem}>
              <span>Phí cơ sở vật chất</span>
              <span>{tuitionBreakdown?.facilityFee.toLocaleString()}đ</span>
            </div>
            <div className={styles.breakdownItem}>
              <span>Phí thư viện</span>
              <span>{tuitionBreakdown?.libraryFee.toLocaleString()}đ</span>
            </div>
            <div className={styles.breakdownItem}>
              <span>Phí hoạt động</span>
              <span>{tuitionBreakdown?.activityFee.toLocaleString()}đ</span>
            </div>
            <div className={styles.breakdownItem}>
              <span>Phí khác</span>
              <span>{tuitionBreakdown?.otherFee.toLocaleString()}đ</span>
            </div>
            {tuitionBreakdown?.scholarship > 0 && (
              <div className={`${styles.breakdownItem} ${styles.discount}`}>
                <span>Học bổng</span>
                <span>-{tuitionBreakdown?.scholarship.toLocaleString()}đ</span>
              </div>
            )}
            {tuitionBreakdown?.discount > 0 && (
              <div className={`${styles.breakdownItem} ${styles.discount}`}>
                <span>Giảm trừ</span>
                <span>-{tuitionBreakdown?.discount.toLocaleString()}đ</span>
              </div>
            )}
            <div className={`${styles.breakdownItem} ${styles.total}`}>
              <span>Tổng cộng</span>
              <span>{tuitionBreakdown?.total.toLocaleString()}đ</span>
            </div>
          </div>
        </Card>

        <Card className={styles.historyCard}>
          <h3 className={styles.cardTitle}>Lịch sử thanh toán</h3>
          {paymentHistory.length > 0 ? (
            <Table
              columns={[
                {
                  key: 'date',
                  title: 'Ngày',
                  width: '120px',
                },
                {
                  key: 'amount',
                  title: 'Số tiền',
                  width: '140px',
                  render: (val) => (
                    <span className={styles.paymentAmount}>{val.toLocaleString()}đ</span>
                  ),
                },
                {
                  key: 'method',
                  title: 'Phương thức',
                  width: '140px',
                  render: (val) => {
                    const MethodIcon = getMethodIcon(val);
                    return (
                      <div className={styles.methodCell}>
                        <MethodIcon />
                        <span>{val}</span>
                      </div>
                    );
                  },
                },
                {
                  key: 'status',
                  title: 'Trạng thái',
                  width: '120px',
                  render: (val) => (
                    <Badge variant="success" size="sm">Hoàn thành</Badge>
                  ),
                },
                {
                  key: 'reference',
                  title: 'Biên lai',
                  width: '140px',
                },
              ]}
              data={paymentHistory}
              emptyText="Chưa có thanh toán nào"
            />
          ) : (
            <div className={styles.emptyHistory}>
              <p>Chưa có thanh toán nào</p>
            </div>
          )}
        </Card>

        <div className={styles.actions}>
          <Button variant="primary" icon={PrintIcon} onClick={handlePrint}>
            In hóa đơn
          </Button>
          <Button variant="secondary" icon={MailIcon} onClick={handleSendReminder}>
            Gửi nhắc nợ
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default TuitionDetail;
