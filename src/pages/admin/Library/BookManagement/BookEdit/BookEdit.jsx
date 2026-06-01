import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button } from '../../../../components/ui';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockLibrary } from '../../../../data/mock/mockLibrary';
import BookForm from '../../../../components/library/BookForm/BookForm';
import styles from './BookEdit.module.css';

const SearchIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const BookEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      const foundBook = mockLibrary.find(b => b.id === id);
      setBook(foundBook);
      setLoading(false);
    }, 500);
  }, [id]);

  const handleSubmit = async (bookData) => {
    setSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const updatedBook = {
      ...book,
      ...bookData,
    };
    
    // In a real app, this would be an API call
    console.log('Updating book:', updatedBook);
    
    toast('Cập nhật sách thành công', { variant: 'success' });
    setSubmitting(false);
    navigate('/admin/library/books');
  };

  const handleCancel = () => {
    navigate(`/admin/library/books/${id}`);
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className={styles.page}>
          <div className={styles.loading}>
            <div className="spinner" />
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (!book) {
    return (
      <AdminLayout>
        <div className={styles.page}>
          <div className={styles.notFound}>
            <div className={styles.notFoundIcon}>
              <SearchIcon />
            </div>
            <h2 className={styles.notFoundTitle}>Không tìm thấy sách</h2>
            <p className={styles.notFoundText}>
              Sách bạn đang chỉnh sửa không tồn tại hoặc đã bị xóa.
            </p>
            <Button
              variant="primary"
              onClick={() => navigate('/admin/library/books')}
            >
              Quay lại danh sách
            </Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className={styles.page}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Chỉnh sửa sách</h1>
          <p className={styles.subtitle}>Cập nhật thông tin sách "{book.title}"</p>
        </div>

        {/* Form Container */}
        <div className={styles.formContainer}>
          <BookForm
            book={book}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            loading={submitting}
          />
        </div>
      </div>
    </AdminLayout>
  );
};

export default BookEdit;
