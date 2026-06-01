import { Card } from '../../../../components/ui';
import Table from '../../../../components/common/Table';
import { mockAssets } from '../../../../data/mock/mockAssets';
import styles from './AssetList.module.css';

const AssetListPage = () => {
  const columns = [
    { key: 'assetCode', title: 'Mã tài sản' },
    { key: 'assetName', title: 'Tên tài sản' },
    { key: 'category', title: 'Danh mục' },
    { key: 'location', title: 'Vị trí' },
    { key: 'condition', title: 'Tình trạng' },
    {
      key: 'value',
      title: 'Giá trị',
      render: (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0 }).format(value),
    },
  ];

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Danh sách tài sản</h1>
      <Card>
        <Table columns={columns} data={mockAssets} emptyText="Không có tài sản nào" />
      </Card>
    </div>
  );
};

export default AssetListPage;
