import { Card } from '../../ui';
import styles from './FacilityTable.module.css';

const FacilityTable = ({ data = [], onEdit, onDelete }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Tên cơ sở</th>
            <th>Loại</th>
            <th>Vị trí</th>
            <th>Sức chứa</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="6" className={styles.empty}>Không có dữ liệu</td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id}>
                <td>{item.facilityName}</td>
                <td>{item.type}</td>
                <td>{item.location}</td>
                <td>{item.capacity}</td>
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

export default FacilityTable;
