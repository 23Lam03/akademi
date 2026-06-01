import { useState, useEffect } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import styles from './RoomFormModal.module.css';

const RoomFormModal = ({ isOpen, onClose, onSubmit, room }) => {
  const [formData, setFormData] = useState({
    roomCode: '',
    roomName: '',
    type: 'classroom',
    capacity: 40,
    building: 'Tòa A',
    floor: 1,
    equipment: [],
    description: '',
  });

  useEffect(() => {
    if (room) {
      setFormData({
        roomCode: room.roomCode || '',
        roomName: room.roomName || '',
        type: room.type || 'classroom',
        capacity: room.capacity || 40,
        building: room.building || 'Tòa A',
        floor: room.floor || 1,
        equipment: room.equipment || [],
        description: room.description || '',
      });
    } else {
      setFormData({
        roomCode: '',
        roomName: '',
        type: 'classroom',
        capacity: 40,
        building: 'Tòa A',
        floor: 1,
        equipment: [],
        description: '',
      });
    }
  }, [room]);

  const typeOptions = [
    { value: 'classroom', label: 'Phòng học' },
    { value: 'lab', label: 'Phòng thực hành' },
    { value: 'meeting', label: 'Phòng họp' },
    { value: 'library', label: 'Thư viện' },
    { value: 'gym', label: 'Phòng thể chất' },
  ];

  const buildingOptions = [
    { value: 'Tòa A', label: 'Tòa A' },
    { value: 'Tòa B', label: 'Tòa B' },
    { value: 'Tòa C', label: 'Tòa C' },
  ];

  const equipmentOptions = [
    { value: 'projector', label: 'Máy chiếu' },
    { value: 'ac', label: 'Điều hòa' },
    { value: 'whiteboard', label: 'Bảng trắng' },
    { value: 'computers', label: 'Máy tính' },
    { value: 'lab_equipment', label: 'Thiết bị phòng thí nghiệm' },
    { value: 'video_conference', label: 'Hội nghị video' },
    { value: 'sports_equipment', label: 'Dụng cụ thể thao' },
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleEquipmentToggle = (equipment) => {
    setFormData(prev => ({
      ...prev,
      equipment: prev.equipment.includes(equipment)
        ? prev.equipment.filter(e => e !== equipment)
        : [...prev.equipment, equipment],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isFormValid = formData.roomCode && formData.roomName && formData.type && formData.capacity;

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>
            {room ? 'Chỉnh sửa phòng' : 'Thêm phòng mới'}
          </h2>
          <button className={styles.closeButton} onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Thông tin phòng</h3>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Mã phòng <span className={styles.required}>*</span>
                </label>
                <Input
                  value={formData.roomCode}
                  onChange={(e) => handleChange('roomCode', e.target.value.toUpperCase())}
                  placeholder="VD: A101"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Tên phòng <span className={styles.required}>*</span>
                </label>
                <Input
                  value={formData.roomName}
                  onChange={(e) => handleChange('roomName', e.target.value)}
                  placeholder="VD: Phòng học 101"
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Loại phòng <span className={styles.required}>*</span>
                </label>
                <Select
                  options={typeOptions}
                  value={formData.type}
                  onChange={(val) => handleChange('type', val)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Sức chứa <span className={styles.required}>*</span>
                </label>
                <Input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => handleChange('capacity', parseInt(e.target.value) || 0)}
                  min={1}
                  max={200}
                />
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Vị trí</h3>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Tòa nhà</label>
                <Select
                  options={buildingOptions}
                  value={formData.building}
                  onChange={(val) => handleChange('building', val)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Tầng</label>
                <Input
                  type="number"
                  value={formData.floor}
                  onChange={(e) => handleChange('floor', parseInt(e.target.value) || 1)}
                  min={1}
                  max={10}
                />
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Trang thiết bị</h3>
            <div className={styles.equipmentGrid}>
              {equipmentOptions.map((option) => (
                <label key={option.value} className={styles.equipmentCheckbox}>
                  <input
                    type="checkbox"
                    checked={formData.equipment.includes(option.value)}
                    onChange={() => handleEquipmentToggle(option.value)}
                  />
                  <span className={styles.checkmark}></span>
                  <span className={styles.equipmentLabel}>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Mô tả</h3>
            <div className={styles.formGroup}>
              <textarea
                className={styles.textarea}
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Nhập mô tả phòng..."
                rows={3}
              />
            </div>
          </div>

          <div className={styles.formActions}>
            <Button variant="secondary" type="button" onClick={onClose}>
              Hủy
            </Button>
            <Button variant="primary" type="submit" disabled={!isFormValid}>
              {room ? 'Lưu thay đổi' : 'Thêm phòng'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoomFormModal;
