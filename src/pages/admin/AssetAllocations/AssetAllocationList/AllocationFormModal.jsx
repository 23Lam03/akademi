import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Select } from '../../../../components/ui';
import Modal from '../../../../components/common/Modal/Modal';
import { mockAssets } from '../../../../data/mock/mockAssets';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import styles from './AllocationFormModal.module.css';

const AllocationFormModal = ({ isOpen, onClose, onSubmit }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    assetId: '',
    allocatedTo: '',
    allocatedType: 'teacher',
    allocationDate: new Date().toISOString().split('T')[0],
    notes: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSubmit?.(formData);
      onClose();
    }, 500);
  };

  const selectedAsset = mockAssets.find(a => a.id === formData.assetId);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cấp phát tài sản" size="lg">
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Tài sản *</label>
          <select
            className={styles.select}
            value={formData.assetId}
            onChange={e => handleChange('assetId', e.target.value)}
            required
          >
            <option value="">-- Chọn tài sản --</option>
            {mockAssets.filter(a => a.status === 'available').map(asset => (
              <option key={asset.id} value={asset.id}>
                {asset.assetCode} - {asset.name}
              </option>
            ))}
          </select>
        </div>

        {selectedAsset && (
          <div className={styles.assetInfo}>
            <div className={styles.infoRow}><span>Loại:</span><span>{selectedAsset.category}</span></div>
            <div className={styles.infoRow}><span>Giá trị:</span><span>{selectedAsset.purchasePrice.toLocaleString('vi-VN')} đ</span></div>
            <div className={styles.infoRow}><span>Vị trí:</span><span>{selectedAsset.location}</span></div>
          </div>
        )}

        <div className={styles.formGroup}>
          <label className={styles.label}>Loại cấp phát *</label>
          <select
            className={styles.select}
            value={formData.allocatedType}
            onChange={e => handleChange('allocatedType', e.target.value)}
            required
          >
            <option value="teacher">Giáo viên</option>
            <option value="class">Lớp học</option>
            <option value="room">Phòng học</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            {formData.allocatedType === 'teacher' ? 'Giáo viên' : formData.allocatedType === 'class' ? 'Lớp học' : 'Phòng học'} *
          </label>
          {formData.allocatedType === 'teacher' ? (
            <select
              className={styles.select}
              value={formData.allocatedTo}
              onChange={e => handleChange('allocatedTo', e.target.value)}
              required
            >
              <option value="">-- Chọn giáo viên --</option>
              {mockTeachers.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          ) : (
            <Input
              placeholder={formData.allocatedType === 'class' ? 'VD: 10A1' : 'VD: P.201'}
              value={formData.allocatedTo}
              onChange={e => handleChange('allocatedTo', e.target.value)}
              required
            />
          )}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Ngày cấp phát *</label>
          <input
            type="date"
            className={styles.input}
            value={formData.allocationDate}
            onChange={e => handleChange('allocationDate', e.target.value)}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Ghi chú</label>
          <textarea
            className={styles.textarea}
            rows={3}
            value={formData.notes}
            onChange={e => handleChange('notes', e.target.value)}
            placeholder="Nhập ghi chú..."
          />
        </div>

        <div className={styles.formActions}>
          <Button type="button" variant="outline" onClick={onClose}>Hủy</Button>
          <Button type="submit" variant="primary" disabled={isLoading}>
            {isLoading ? 'Đang xử lý...' : 'Cấp phát'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AllocationFormModal;
