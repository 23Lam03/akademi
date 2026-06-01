import { useState, useEffect } from 'react';
import styles from './InventoryForm.module.css';

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const FileTextIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const generateInventoryCode = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `KK-${year}${month}${day}-${random}`;
};

const InventoryForm = ({
  initialData = null,
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create',
  assets = [],
}) => {
  const [formData, setFormData] = useState({
    inventoryCode: '',
    inventoryDate: new Date().toISOString().split('T')[0],
    location: '',
    inspector: '',
    notes: '',
    selectedAssets: [],
    assetDetails: {},
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        inventoryCode: initialData.inventoryCode || '',
        inventoryDate: initialData.inventoryDate || new Date().toISOString().split('T')[0],
        location: initialData.location || '',
        inspector: initialData.inspector || '',
        notes: initialData.notes || '',
        selectedAssets: initialData.items?.map(item => item.assetId) || [],
        assetDetails: initialData.items?.reduce((acc, item) => {
          acc[item.assetId] = {
            found: item.result !== 'missing',
            condition: item.condition || 'good',
            notes: item.notes || '',
          };
          return acc;
        }, {}) || {},
      });
    } else if (mode === 'create') {
      setFormData(prev => ({
        ...prev,
        inventoryCode: generateInventoryCode(),
      }));
    }
  }, [initialData, mode]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setTouched(prev => ({ ...prev, [field]: true }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleAssetToggle = (assetId) => {
    setFormData(prev => {
      const isSelected = prev.selectedAssets.includes(assetId);
      const newSelected = isSelected
        ? prev.selectedAssets.filter(id => id !== assetId)
        : [...prev.selectedAssets, assetId];

      const newDetails = { ...prev.assetDetails };
      if (!isSelected) {
        newDetails[assetId] = { found: true, condition: 'good', notes: '' };
      } else {
        delete newDetails[assetId];
      }

      return {
        ...prev,
        selectedAssets: newSelected,
        assetDetails: newDetails,
      };
    });
    setTouched(prev => ({ ...prev, selectedAssets: true }));
  };

  const handleAssetDetailChange = (assetId, field, value) => {
    setFormData(prev => ({
      ...prev,
      assetDetails: {
        ...prev.assetDetails,
        [assetId]: {
          ...prev.assetDetails[assetId],
          [field]: value,
        },
      },
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.inventoryCode.trim()) {
      newErrors.inventoryCode = 'Mã kiểm kê là bắt buộc';
    }

    if (!formData.inventoryDate) {
      newErrors.inventoryDate = 'Ngày kiểm kê là bắt buộc';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Địa điểm là bắt buộc';
    }

    if (!formData.inspector.trim()) {
      newErrors.inspector = 'Người thực hiện là bắt buộc';
    }

    if (formData.selectedAssets.length === 0) {
      newErrors.selectedAssets = 'Vui lòng chọn ít nhất một tài sản';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      inventoryCode: true,
      inventoryDate: true,
      location: true,
      inspector: true,
      selectedAssets: true,
    });

    if (!validate()) return;

    const items = formData.selectedAssets.map(assetId => {
      const detail = formData.assetDetails[assetId] || {};
      return {
        assetId,
        found: detail.found !== false,
        condition: detail.condition || 'good',
        notes: detail.notes || '',
        result: detail.found === false ? 'missing' : 'enough',
      };
    });

    onSubmit?.({
      ...formData,
      items,
    });
  };

  const renderFieldError = (field) => {
    if (touched[field] && errors[field]) {
      return <span className={styles.fieldError}>{errors[field]}</span>;
    }
    return null;
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formSection}>
        <h3 className={styles.sectionTitle}>Thông tin kiểm kê</h3>

        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label}>
              <FileTextIcon />
              <span>Mã kiểm kê</span>
            </label>
            <input
              type="text"
              value={formData.inventoryCode}
              onChange={(e) => handleChange('inventoryCode', e.target.value)}
              className={`${styles.input} ${touched.inventoryCode && errors.inventoryCode ? styles.inputError : ''}`}
              placeholder="Mã kiểm kê tự động"
              disabled={mode === 'edit'}
            />
            {renderFieldError('inventoryCode')}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              <CalendarIcon />
              <span>Ngày kiểm kê</span>
            </label>
            <input
              type="date"
              value={formData.inventoryDate}
              onChange={(e) => handleChange('inventoryDate', e.target.value)}
              className={`${styles.input} ${touched.inventoryDate && errors.inventoryDate ? styles.inputError : ''}`}
            />
            {renderFieldError('inventoryDate')}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              <MapPinIcon />
              <span>Địa điểm</span>
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => handleChange('location', e.target.value)}
              className={`${styles.input} ${touched.location && errors.location ? styles.inputError : ''}`}
              placeholder="Nhập địa điểm kiểm kê"
            />
            {renderFieldError('location')}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              <UserIcon />
              <span>Người thực hiện</span>
            </label>
            <input
              type="text"
              value={formData.inspector}
              onChange={(e) => handleChange('inspector', e.target.value)}
              className={`${styles.input} ${touched.inspector && errors.inspector ? styles.inputError : ''}`}
              placeholder="Nhập tên người thực hiện"
            />
            {renderFieldError('inspector')}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            <FileTextIcon />
            <span>Ghi chú</span>
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            className={styles.textarea}
            placeholder="Nhập ghi chú (nếu có)"
            rows={3}
          />
        </div>
      </div>

      <div className={styles.formSection}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Chọn tài sản kiểm kê</h3>
          <span className={styles.selectedCount}>
            {formData.selectedAssets.length} tài sản được chọn
          </span>
        </div>

        {renderFieldError('selectedAssets')}

        {assets.length > 0 ? (
          <div className={styles.assetList}>
            {assets.map((asset) => {
              const isSelected = formData.selectedAssets.includes(asset.id);
              const detail = formData.assetDetails[asset.id] || {};

              return (
                <div key={asset.id} className={`${styles.assetItem} ${isSelected ? styles.assetItemSelected : ''}`}>
                  <div className={styles.assetCheckbox}>
                    <input
                      type="checkbox"
                      id={`asset-${asset.id}`}
                      checked={isSelected}
                      onChange={() => handleAssetToggle(asset.id)}
                      className={styles.checkbox}
                    />
                    <label htmlFor={`asset-${asset.id}`} className={styles.checkboxLabel}>
                      <span className={styles.customCheckbox}>
                        {isSelected && <CheckIcon />}
                      </span>
                    </label>
                  </div>

                  <div className={styles.assetInfo}>
                    <div className={styles.assetHeader}>
                      <span className={styles.assetName}>{asset.name}</span>
                      <span className={styles.assetCode}>{asset.code}</span>
                    </div>
                    <div className={styles.assetMeta}>
                      <span>{asset.category?.name || asset.categoryName || 'N/A'}</span>
                      <span>{asset.location || asset.roomName || 'N/A'}</span>
                    </div>
                  </div>

                  {isSelected && (
                    <div className={styles.assetDetails}>
                      <div className={styles.assetDetailItem}>
                        <label className={styles.detailLabel}>Tình trạng</label>
                        <select
                          value={detail.condition || 'good'}
                          onChange={(e) => handleAssetDetailChange(asset.id, 'condition', e.target.value)}
                          className={styles.select}
                        >
                          <option value="good">Tốt</option>
                          <option value="fair">Trung bình</option>
                          <option value="poor">Kém</option>
                        </select>
                      </div>

                      <div className={styles.assetDetailItem}>
                        <label className={styles.detailLabel}>Kết quả</label>
                        <div className={styles.toggleButtons}>
                          <button
                            type="button"
                            className={`${styles.toggleBtn} ${detail.found !== false ? styles.toggleActive : ''}`}
                            onClick={() => handleAssetDetailChange(asset.id, 'found', true)}
                          >
                            <CheckIcon />
                            <span>Có mặt</span>
                          </button>
                          <button
                            type="button"
                            className={`${styles.toggleBtn} ${styles.toggleDanger} ${detail.found === false ? styles.toggleActive : ''}`}
                            onClick={() => handleAssetDetailChange(asset.id, 'found', false)}
                          >
                            <XIcon />
                            <span>Thiếu</span>
                          </button>
                        </div>
                      </div>

                      <div className={styles.assetDetailItem}>
                        <label className={styles.detailLabel}>Ghi chú</label>
                        <input
                          type="text"
                          value={detail.notes || ''}
                          onChange={(e) => handleAssetDetailChange(asset.id, 'notes', e.target.value)}
                          className={styles.inputSmall}
                          placeholder="Ghi chú..."
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className={styles.emptyAssets}>
            <p>Không có tài sản nào để kiểm kê</p>
          </div>
        )}
      </div>

      <div className={styles.formActions}>
        <button
          type="button"
          onClick={onCancel}
          className={styles.btnCancel}
          disabled={isLoading}
        >
          Hủy bỏ
        </button>
        <button
          type="submit"
          className={styles.btnSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <span className={styles.spinner} />
          ) : (
            <>
              <CheckIcon />
              <span>{mode === 'edit' ? 'Cập nhật' : 'Tạo phiếu kiểm kê'}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default InventoryForm;
