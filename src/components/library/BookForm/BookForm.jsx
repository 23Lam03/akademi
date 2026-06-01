import { useState, useEffect } from 'react';
import styles from './BookForm.module.css';

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const AlertCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const BookForm = ({
  initialData = null,
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create',
  categories = [],
  authors = [],
  publishers = [],
}) => {
  const [formData, setFormData] = useState({
    isbn: '',
    title: '',
    description: '',
    coverImage: '',
    categoryId: '',
    authorId: '',
    publisherId: '',
    publishYear: new Date().getFullYear(),
    totalCopies: 1,
    pages: 0,
    language: 'Tiếng Việt',
    price: 0,
    location: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        isbn: initialData.isbn || '',
        title: initialData.title || '',
        description: initialData.description || '',
        coverImage: initialData.coverImage || '',
        categoryId: initialData.categoryId || '',
        authorId: initialData.authorId || '',
        publisherId: initialData.publisherId || '',
        publishYear: initialData.publishYear || new Date().getFullYear(),
        totalCopies: initialData.totalCopies || 1,
        pages: initialData.pages || 0,
        language: initialData.language || 'Tiếng Việt',
        price: initialData.price || 0,
        location: initialData.location || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? (value === '' ? '' : Number(value)) : value,
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.isbn.trim()) {
      newErrors.isbn = 'ISBN là bắt buộc';
    } else if (!/^[\d-]+$/.test(formData.isbn)) {
      newErrors.isbn = 'ISBN không hợp lệ (ví dụ: 978-604-3-12345-1)';
    }

    if (!formData.title.trim()) {
      newErrors.title = 'Tên sách là bắt buộc';
    }

    if (!formData.categoryId) {
      newErrors.categoryId = 'Danh mục là bắt buộc';
    }

    if (!formData.authorId) {
      newErrors.authorId = 'Tác giả là bắt buộc';
    }

    if (!formData.publisherId) {
      newErrors.publisherId = 'Nhà xuất bản là bắt buộc';
    }

    if (!formData.publishYear) {
      newErrors.publishYear = 'Năm xuất bản là bắt buộc';
    } else if (formData.publishYear < 1900 || formData.publishYear > new Date().getFullYear() + 1) {
      newErrors.publishYear = 'Năm xuất bản không hợp lệ';
    }

    if (formData.totalCopies === '' || formData.totalCopies < 1) {
      newErrors.totalCopies = 'Số lượng phải lớn hơn 0';
    }

    if (formData.pages !== '' && formData.pages < 1) {
      newErrors.pages = 'Số trang phải lớn hơn 0';
    }

    if (formData.price !== '' && formData.price < 0) {
      newErrors.price = 'Giá không được âm';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit?.(formData);
    }
  };

  return (
    <div className={styles.formContainer}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          {/* Row 1 */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              ISBN <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              name="isbn"
              value={formData.isbn}
              onChange={handleChange}
              className={`${styles.input} ${errors.isbn ? styles.inputError : ''}`}
              placeholder="978-604-3-12345-1"
              disabled={mode === 'view'}
            />
            {errors.isbn && (
              <span className={styles.errorMessage}>
                <AlertCircleIcon />
                {errors.isbn}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              Tên sách <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
              placeholder="Nhập tên sách"
              disabled={mode === 'view'}
            />
            {errors.title && (
              <span className={styles.errorMessage}>
                <AlertCircleIcon />
                {errors.title}
              </span>
            )}
          </div>

          {/* Row 2 */}
          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label className={styles.label}>Mô tả</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className={styles.textarea}
              placeholder="Nhập mô tả sách"
              rows={3}
              disabled={mode === 'view'}
            />
          </div>

          {/* Row 3 */}
          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label className={styles.label}>Link ảnh bìa</label>
            <input
              type="url"
              name="coverImage"
              value={formData.coverImage}
              onChange={handleChange}
              className={styles.input}
              placeholder="https://example.com/cover.jpg"
              disabled={mode === 'view'}
            />
          </div>

          {/* Row 4 */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Danh mục <span className={styles.required}>*</span>
            </label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              className={`${styles.select} ${errors.categoryId ? styles.inputError : ''}`}
              disabled={mode === 'view'}
            >
              <option value="">Chọn danh mục</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            {errors.categoryId && (
              <span className={styles.errorMessage}>
                <AlertCircleIcon />
                {errors.categoryId}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              Tác giả <span className={styles.required}>*</span>
            </label>
            <select
              name="authorId"
              value={formData.authorId}
              onChange={handleChange}
              className={`${styles.select} ${errors.authorId ? styles.inputError : ''}`}
              disabled={mode === 'view'}
            >
              <option value="">Chọn tác giả</option>
              {authors.map(author => (
                <option key={author.id} value={author.id}>{author.name}</option>
              ))}
            </select>
            {errors.authorId && (
              <span className={styles.errorMessage}>
                <AlertCircleIcon />
                {errors.authorId}
              </span>
            )}
          </div>

          {/* Row 5 */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Nhà xuất bản <span className={styles.required}>*</span>
            </label>
            <select
              name="publisherId"
              value={formData.publisherId}
              onChange={handleChange}
              className={`${styles.select} ${errors.publisherId ? styles.inputError : ''}`}
              disabled={mode === 'view'}
            >
              <option value="">Chọn NXB</option>
              {publishers.map(pub => (
                <option key={pub.id} value={pub.id}>{pub.name}</option>
              ))}
            </select>
            {errors.publisherId && (
              <span className={styles.errorMessage}>
                <AlertCircleIcon />
                {errors.publisherId}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              Năm xuất bản <span className={styles.required}>*</span>
            </label>
            <input
              type="number"
              name="publishYear"
              value={formData.publishYear}
              onChange={handleChange}
              className={`${styles.input} ${errors.publishYear ? styles.inputError : ''}`}
              placeholder="2024"
              min={1900}
              max={new Date().getFullYear() + 1}
              disabled={mode === 'view'}
            />
            {errors.publishYear && (
              <span className={styles.errorMessage}>
                <AlertCircleIcon />
                {errors.publishYear}
              </span>
            )}
          </div>

          {/* Row 6 */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Số lượng <span className={styles.required}>*</span>
            </label>
            <input
              type="number"
              name="totalCopies"
              value={formData.totalCopies}
              onChange={handleChange}
              className={`${styles.input} ${errors.totalCopies ? styles.inputError : ''}`}
              placeholder="1"
              min={1}
              disabled={mode === 'view'}
            />
            {errors.totalCopies && (
              <span className={styles.errorMessage}>
                <AlertCircleIcon />
                {errors.totalCopies}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Số trang</label>
            <input
              type="number"
              name="pages"
              value={formData.pages}
              onChange={handleChange}
              className={`${styles.input} ${errors.pages ? styles.inputError : ''}`}
              placeholder="0"
              min={1}
              disabled={mode === 'view'}
            />
            {errors.pages && (
              <span className={styles.errorMessage}>
                <AlertCircleIcon />
                {errors.pages}
              </span>
            )}
          </div>

          {/* Row 7 */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Ngôn ngữ</label>
            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
              className={styles.select}
              disabled={mode === 'view'}
            >
              <option value="Tiếng Việt">Tiếng Việt</option>
              <option value="English">English</option>
              <option value="Tiếng Pháp">Tiếng Pháp</option>
              <option value="Tiếng Trung">Tiếng Trung</option>
              <option value="Tiếng Nhật">Tiếng Nhật</option>
              <option value="Tiếng Hàn">Tiếng Hàn</option>
              <option value="Khác">Khác</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Giá (VND)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className={`${styles.input} ${errors.price ? styles.inputError : ''}`}
              placeholder="0"
              min={0}
              disabled={mode === 'view'}
            />
            {errors.price && (
              <span className={styles.errorMessage}>
                <AlertCircleIcon />
                {errors.price}
              </span>
            )}
          </div>

          {/* Row 8 */}
          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label className={styles.label}>Vị trí (Kệ sách)</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={styles.input}
              placeholder="A-01-01"
              disabled={mode === 'view'}
            />
          </div>
        </div>

        {/* Form Actions */}
        {mode !== 'view' && (
          <div className={styles.formActions}>
            <button
              type="button"
              onClick={onCancel}
              className={styles.cancelBtn}
              disabled={isLoading}
            >
              <XIcon />
              Hủy bỏ
            </button>
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isLoading}
            >
              {isLoading ? 'Đang xử lý...' : mode === 'create' ? 'Thêm sách' : 'Lưu thay đổi'}
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default BookForm;
