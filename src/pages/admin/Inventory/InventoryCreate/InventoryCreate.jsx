import { Card, Button } from '../../../../components/ui';
import styles from './InventoryCreate.module.css';

const InventoryCreatePage = () => {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Tạo phiếu kiểm kê</h1>
      <Card>
        <Card.Body>
          <Form>
            <Form.Group>
              <Form.Label>Ngày kiểm kê</Form.Label>
              <Form.Input type="date" />
            </Form.Group>
            <Form.Group>
              <Form.Label>Ghi chú</Form.Label>
              <Form.Textarea rows={4} placeholder="Nhập ghi chú" />
            </Form.Group>
            <div className={styles.actions}>
              <Button variant="secondary">Hủy</Button>
              <Button variant="primary">Tạo phiếu</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default InventoryCreatePage;
