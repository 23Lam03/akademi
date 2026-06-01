import { Card } from '../../../../components/ui';
import Table from '../../../../components/common/Table';
import { mockAssets } from '../../../../data/mock/mockAssets';
import styles from './MaintenanceList.module.css';

const mockMaintenance = [
  { id: 'mt001', assetName: 'Máy chiếu Epson EB-X51', type: 'Sửa chữa', status: 'pending', requestedBy: 'Nguyễn Thị Mai', requestDate: '2024-01-15' },
  { id: 'mt002', assetName: 'Máy in Laser HP LaserJet', type: 'Bảo hành', status: 'in_progress', requestedBy: 'Trần Văn Hùng', requestDate: '2024-01-14' },
  { id: 'mt003', assetName: 'Điều hòa Panasonic 24000BTU', type: 'Kiểm tra định kỳ', status: 'completed', requestedBy: 'Lê Thu Hương', requestDate: '2024-01-10' },
];

const MaintenanceListPage = () => {
  const columns = [
    { key: 'id', title: 'Mã yêu cầu' },
    { key: 'assetName', title: 'Tài sản' },
    { key: 'type', title: 'Loại yêu cầu' },
    { key: 'requestedBy', title: 'Người yêu cầu' },
    { key: 'requestDate', title: 'Ngày yêu cầu' },
    { key: 'status', title: 'Trạng thái' },
  ];

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Quản lý bảo trì</h1>
      <Card>
        <Table columns={columns} data={mockMaintenance} emptyText="Không có yêu cầu bảo trì" />
      </Card>
    </div>
  );
};

export default MaintenanceListPage;
