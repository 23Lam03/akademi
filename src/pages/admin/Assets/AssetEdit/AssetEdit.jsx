import { Card, Button } from '../../../../components/ui';
import { useParams } from 'react-router-dom';
import styles from './AssetEdit.module.css';

const AssetEditPage = () => {
  const { id } = useParams();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Chỉnh sửa tài sản</h1>
      <Card>
        <Card.Body>
          <Form>
            <Form.Group>
              <Form.Label>Tên tài sản</Form.Label>
              <Form.Input placeholder="Nhập tên tài sản" defaultValue="Máy tính Dell OptiPlex 7080" />
            </Form.Group>
            <Form.Group>
              <Form.Label>Tình trạng</Form.Label>
              <Form.Select defaultValue="good">
                <option value="good">Tốt</option>
                <option value="fair">Khá</option>
                <option value="poor">Kém</option>
              </Form.Select>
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

export default AssetEditPage;
