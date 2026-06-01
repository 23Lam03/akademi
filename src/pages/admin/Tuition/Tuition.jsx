import { useState } from 'react';
import Layout from '../../../components/layout/Layout';
import { Card, Button, Badge } from '../../../components/ui';
import Table from '../../../components/common/Table/Table';
import styles from './Tuition.module.css';

const Tuition = () => {
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('05/2026');

  const classes = ['all', '10A1', '10A2', '10A3', '11A1', '11A2', '12A1', '12A2', '12A3'];
  const months = ['05/2026', '04/2026', '03/2026', '02/2026', '01/2026'];

  const tuitionData = [
    { id: 1, name: 'Nguyễn Văn Minh', class: '10A1', monthlyFee: 1500000, paid: 1500000, dueDate: '15/05/2026', status: 'paid' },
    { id: 2, name: 'Trần Thị Lan', class: '10A1', monthlyFee: 1500000, paid: 1500000, dueDate: '15/05/2026', status: 'paid' },
    { id: 3, name: 'Lê Hoàng Nam', class: '10A2', monthlyFee: 1500000, paid: 0, dueDate: '15/05/2026', status: 'unpaid' },
    { id: 4, name: 'Phạm Thu Hà', class: '10A2', monthlyFee: 1500000, paid: 750000, dueDate: '15/05/2026', status: 'partial' },
    { id: 5, name: 'Hoàng Đức Anh', class: '11A1', monthlyFee: 1500000, paid: 1500000, dueDate: '15/05/2026', status: 'paid' },
    { id: 6, name: 'Ngô Mai Phương', class: '11A1', monthlyFee: 1500000, paid: 0, dueDate: '15/04/2026', status: 'overdue' },
    { id: 7, name: 'Đặng Minh Tuấn', class: '11A2', monthlyFee: 1500000, paid: 1500000, dueDate: '15/05/2026', status: 'paid' },
    { id: 8, name: 'Bùi Thị Yến', class: '11A2', monthlyFee: 1500000, paid: 0, dueDate: '15/04/2026', status: 'overdue' },
    { id: 9, name: 'Vũ Công Hieu', class: '12A1', monthlyFee: 1500000, paid: 1500000, dueDate: '15/05/2026', status: 'paid' },
    { id: 10, name: 'Trương Thanh Thúy', class: '12A1', monthlyFee: 1500000, paid: 1500000, dueDate: '15/05/2026', status: 'paid' },
  ];

  const getStatusBadge = (status) => {
    const variants = {
      paid: 'success',
      unpaid: 'danger',
      partial: 'warning',
      overdue: 'danger'
    };
    const labels = {
      paid: 'Đã đóng',
      unpaid: 'Chưa đóng',
      partial: 'Còn nợ',
      overdue: 'Quá hạn'
    };
    return <Badge variant={variants[status]}>{labels[status]}</Badge>;
  };

  const filteredData = tuitionData.filter(item => {
    if (selectedClass !== 'all' && item.class !== selectedClass) return false;
    if (selectedStatus !== 'all' && item.status !== selectedStatus) return false;
    return true;
  });

  const columns = [
    { key: 'index', title: 'STT', width: '60px', render: (_, __, idx) => idx + 1 },
    { key: 'name', title: 'Họ tên' },
    { key: 'class', title: 'Lớp', width: '100px' },
    { key: 'monthlyFee', title: 'Học phí tháng', width: '140px', render: (fee) => `${fee.toLocaleString()}đ` },
    { key: 'paid', title: 'Đã đóng', width: '140px', render: (paid) => `${paid.toLocaleString()}đ` },
    { key: 'dueDate', title: 'Hạn đóng', width: '120px' },
    { key: 'status', title: 'Trạng thái', width: '120px', render: (status) => getStatusBadge(status) },
    {
      key: 'actions',
      title: 'Hành động',
      width: '100px',
      render: () => (
        <button className={styles.collectBtn}>💰 Thu</button>
      )
    },
  ];

  return (
    <Layout 
      title="Quản lý học phí" 
      description="Quản lý thu học phí học sinh"
      actions={
        <Button variant="primary">
          💰 Thu học phí
        </Button>
      }
    >
      <div className={styles.tuition}>
        <Card>
          <Card.Body>
            <div className={styles.filters}>
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Lớp:</label>
                <select 
                  value={selectedClass} 
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className={styles.select}
                >
                  {classes.map(cls => (
                    <option key={cls} value={cls}>{cls === 'all' ? 'Tất cả' : cls}</option>
                  ))}
                </select>
              </div>
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Trạng thái:</label>
                <select 
                  value={selectedStatus} 
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className={styles.select}
                >
                  <option value="all">Tất cả</option>
                  <option value="paid">Đã đóng</option>
                  <option value="unpaid">Chưa đóng</option>
                  <option value="overdue">Quá hạn</option>
                </select>
              </div>
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Tháng:</label>
                <select 
                  value={selectedMonth} 
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className={styles.select}
                >
                  {months.map(month => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </select>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Header title={`Danh sách học phí tháng ${selectedMonth}`} />
          <Card.Body>
            <Table columns={columns} data={filteredData} />
          </Card.Body>
        </Card>
      </div>
    </Layout>
  );
};

export default Tuition;
