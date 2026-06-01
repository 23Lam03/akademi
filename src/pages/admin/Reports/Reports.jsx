import { useState } from 'react';
import Layout from '../../../components/layout/Layout';
import { Card, Button } from '../../../components/ui';
import styles from './Reports.module.css';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('academic');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-05-30');

  const reportTypes = [
    { id: 'academic', label: 'Học tập', icon: '📊' },
    { id: 'finance', label: 'Tài chính', icon: '💰' },
    { id: 'hr', label: 'Nhân sự', icon: '👥' },
    { id: 'attendance', label: 'Điểm danh', icon: '✅' },
  ];

  return (
    <Layout 
      title="Báo cáo & Thống kê" 
      description="Xem và xuất các báo cáo của trường học"
    >
      <div className={styles.reports}>
        <Card>
          <Card.Body>
            <div className={styles.reportTypeSelector}>
              {reportTypes.map((type) => (
                <button
                  key={type.id}
                  className={`${styles.reportTypeBtn} ${selectedReport === type.id ? styles.active : ''}`}
                  onClick={() => setSelectedReport(type.id)}
                >
                  <span className={styles.reportIcon}>{type.icon}</span>
                  <span className={styles.reportLabel}>{type.label}</span>
                </button>
              ))}
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Body>
            <div className={styles.dateRange}>
              <div className={styles.dateField}>
                <label className={styles.dateLabel}>Từ ngày:</label>
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className={styles.dateInput}
                />
              </div>
              <div className={styles.dateField}>
                <label className={styles.dateLabel}>Đến ngày:</label>
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className={styles.dateInput}
                />
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Header 
            title={`Báo cáo ${reportTypes.find(t => t.id === selectedReport)?.label}`}
            actions={
              <div className={styles.exportActions}>
                <Button variant="outline" size="sm">
                  📥 Xuất PDF
                </Button>
                <Button variant="outline" size="sm">
                  📊 Xuất Excel
                </Button>
              </div>
            }
          />
          <Card.Body>
            <div className={styles.chartPlaceholder}>
              <div className={styles.chartIcon}>📈</div>
              <h3>Biểu đồ thống kê</h3>
              <p>Dữ liệu báo cáo {reportTypes.find(t => t.id === selectedReport)?.label.toLowerCase()}</p>
              <p className={styles.dateRangeText}>
                Từ {startDate} đến {endDate}
              </p>
            </div>
          </Card.Body>
        </Card>
      </div>
    </Layout>
  );
};

export default Reports;
