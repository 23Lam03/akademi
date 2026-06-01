import Badge from '../../ui/Badge';
import styles from './TeacherContractCard.module.css';

const TeacherContractCard = ({ contracts = [], teacher }) => {
  const currentContract = contracts.find(c => c.status === 'active') || contracts[0];

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount) => {
    if (!amount) return '-';
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge variant="success" size="sm" dot>Đang hiệu lực</Badge>;
      case 'expired':
        return <Badge variant="danger" size="sm" dot>Hết hạn</Badge>;
      case 'terminated':
        return <Badge variant="default" size="sm" dot>Đã chấm dứt</Badge>;
      case 'renewed':
        return <Badge variant="info" size="sm" dot>Đã gia hạn</Badge>;
      case 'pending':
        return <Badge variant="warning" size="sm" dot>Chờ ký</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

  const getDaysUntilExpiry = (endDate) => {
    if (!endDate) return null;
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilExpiry = currentContract ? getDaysUntilExpiry(currentContract.endDate) : null;

  const getContractTypeName = (type) => {
    const types = {
      'permanent': 'Hợp đồng vô thời hạn',
      'definite': 'Hợp đồng có thời hạn',
      'seasonal': 'Hợp đồng thời vụ',
      'probation': 'Hợp đồng thử việc',
    };
    return types[type] || type;
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          Hợp đồng lao động
        </h3>
        {teacher && (
          <span className={styles.teacherName}>{teacher.fullName}</span>
        )}
      </div>

      {currentContract && (
        <div className={styles.currentContract}>
          <div className={styles.contractHeader}>
            <div>
              <span className={styles.contractLabel}>Hợp đồng hiện tại</span>
              <h4 className={styles.contractCode}>{currentContract.contractCode}</h4>
            </div>
            {getStatusBadge(currentContract.status)}
          </div>

          <div className={styles.contractDetails}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Loại hợp đồng</span>
              <span className={styles.detailValue}>{getContractTypeName(currentContract.type)}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Ngày bắt đầu</span>
              <span className={styles.detailValue}>{formatDate(currentContract.startDate)}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Ngày kết thúc</span>
              <span className={styles.detailValue}>{formatDate(currentContract.endDate)}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Lương</span>
              <span className={styles.detailValue}>{formatCurrency(currentContract.salary)}</span>
            </div>
          </div>

          {daysUntilExpiry !== null && daysUntilExpiry <= 90 && (
            <div className={`${styles.expiryWarning} ${daysUntilExpiry <= 30 ? styles.expiryCritical : ''}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>
                Hợp đồng sẽ hết hạn sau <strong>{daysUntilExpiry} ngày</strong>
              </span>
            </div>
          )}
        </div>
      )}

      <div className={styles.timelineSection}>
        <h4 className={styles.sectionTitle}>Lịch sử hợp đồng</h4>
        <div className={styles.timeline}>
          {contracts.map((contract, index) => (
            <div key={index} className={`${styles.timelineItem} ${contract.status === 'active' ? styles.active : ''}`}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeader}>
                  <span className={styles.timelineCode}>{contract.contractCode}</span>
                  {getStatusBadge(contract.status)}
                </div>
                <span className={styles.timelineType}>{getContractTypeName(contract.type)}</span>
                <span className={styles.timelineDate}>
                  {formatDate(contract.startDate)} - {formatDate(contract.endDate)}
                </span>
                {contract.notes && (
                  <p className={styles.timelineNotes}>{contract.notes}</p>
                )}
              </div>
            </div>
          ))}
        </div>
        {contracts.length === 0 && (
          <div className={styles.emptyState}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <p>Chưa có hợp đồng nào</p>
          </div>
        )}
      </div>

      <div className={styles.tableSection}>
        <h4 className={styles.sectionTitle}>Danh sách hợp đồng</h4>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Mã</th>
                <th>Loại</th>
                <th>Bắt đầu</th>
                <th>Kết thúc</th>
                <th>Lương</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((contract, index) => (
                <tr key={index}>
                  <td className={styles.contractCodeCell}>{contract.contractCode}</td>
                  <td>{getContractTypeName(contract.type)}</td>
                  <td>{formatDate(contract.startDate)}</td>
                  <td>{formatDate(contract.endDate)}</td>
                  <td>{formatCurrency(contract.salary)}</td>
                  <td>{getStatusBadge(contract.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeacherContractCard;
