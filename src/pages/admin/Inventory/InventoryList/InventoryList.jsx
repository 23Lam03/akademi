import { Card } from '../../../../components/ui';
import Table from '../../../../components/common/Table';
import { mockAssets } from '../../../../data/mock/mockAssets';
import styles from './InventoryList.module.css';

const InventoryListPage = () => {
  const columns = [
    { key: 'assetCode', title: 'Mã tài sản' },
    { key: 'assetName', title: 'Tên tài sản' },
    { key: 'category', title: 'Danh mục' },
    { key: 'condition', title: 'Tình trạng' },
    { key: 'status', title: 'Trạng thái' },
  ];

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Kiểm kê tài sản</h1>
      <Card>
        <Table columns={columns} data={mockAssets} emptyText="Không có tài sản nào" />
      </Card>
    </div>
  );
};

export default InventoryListPage;
