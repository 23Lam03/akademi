import { Card, Button } from '../../../../components/ui';
import styles from './AssetCreate.module.css';

const AssetCreatePage = () => {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Thêm tài sản mới</h1>
      <Card>
        <Card.Body>
          <Form>
            <Form.Group>
              <Form.Label>Tên tài sản</Form.Label>
              <Form.Input placeholder="Nhập tên tài sản" />
            </Form.Group>
            <Form.Group>
              <Form.Label>Danh mục</Form.Label>
              <Form.Select>
                <option value="">-- Chọn danh mục --</option>
                <option value="electronics">Thiết bị điện tử</option>
                <option value="furniture">Nội thất</option>
                <option value="equipment">Thiết bị</option>
              </Form.Select>
            </Form.Group>
            <Form.Group>
              <Form.Label>Vị trí</Form.Label>
              <Form.Input placeholder="Nhập vị trí" />
            </Form.Group>
            <Form.Group>
              <Form.Label>Giá trị</Form.Label>
              <Form.Input type="number" placeholder="Nhập giá trị" />
            </Form.Group>
            <div className={styles.actions}>
              <Button variant="secondary">Hủy</Button>
              <Button variant="primary">Lưu</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default AssetCreatePage;
