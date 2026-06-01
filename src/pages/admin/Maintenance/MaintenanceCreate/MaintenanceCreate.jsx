import { Card, Button } from '../../../../components/ui';
import styles from './MaintenanceCreate.module.css';

const MaintenanceCreatePage = () => {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Tạo yêu cầu bảo trì</h1>
      <Card>
        <Card.Body>
          <Form>
            <Form.Group>
              <Form.Label>Tài sản</Form.Label>
              <Form.Select>
                <option value="">-- Chọn tài sản --</option>
                <option value="as001">Máy tính Dell OptiPlex 7080</option>
              </Form.Select>
            </Form.Group>
            <Form.Group>
              <Form.Label>Loại yêu cầu</Form.Label>
              <Form.Select>
                <option value="">-- Chọn loại --</option>
                <option value="repair">Sửa chữa</option>
                <option value="warranty">Bảo hành</option>
                <option value="upgrade">Nâng cấp</option>
              </Form.Select>
            </Form.Group>
            <Form.Group>
              <Form.Label>Mô tả</Form.Label>
              <Form.Textarea rows={4} placeholder="Mô tả chi tiết vấn đề" />
            </Form.Group>
            <div className={styles.actions}>
              <Button variant="secondary">Hủy</Button>
              <Button variant="primary">Gửi yêu cầu</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default MaintenanceCreatePage;
