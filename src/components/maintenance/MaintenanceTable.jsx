import { Card } from '../../ui';
import styles from './MaintenanceTable.module.css';

const MaintenanceTable = ({ data = [], onEdit, onDelete }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Mã</th>
            <th>Tài sản</th>
            <th>Loại</th>
            <th>Người yêu cầu</th>
            <th>Ngày</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="7" className={styles.empty}>Không có dữ liệu</td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.assetName}</td>
                <td>{item.type}</td>
                <td>{item.requestedBy}</td>
                <td>{item.requestDate}</td>
                <td>{item.status}</td>
                <td>
                  <button onClick={() => onEdit?.(item)}>Sửa</button>
                  <button onClick={() => onDelete?.(item)}>Xóa</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MaintenanceTable;
