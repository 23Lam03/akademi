import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Input, Select } from '../../../../components/ui';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockLibrary } from '../../../../data/mock/mockLibrary';
import BookForm from '../../../../components/library/BookForm/BookForm';
import styles from './BookCreate.module.css';

const BookCreate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (bookData) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newBook = {
      ...bookData,
      id: `book${String(mockLibrary.length + 1).padStart(3, '0')}`,
      bookCode: `BK${String(mockLibrary.length + 1).padStart(3, '0')}`,
      status: 'available',
      coverImage: null,
    };
    
    // In a real app, this would be an API call
    console.log('Creating book:', newBook);
    
    toast('Thêm sách mới thành công', { variant: 'success' });
    setLoading(false);
    navigate('/admin/library/books');
  };

  const handleCancel = () => {
    navigate('/admin/library/books');
  };

  return (
    <AdminLayout>
      <div className={styles.page}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Thêm sách mới</h1>
          <p className={styles.subtitle}>Điền thông tin để thêm sách mới vào thư viện</p>
        </div>

        {/* Form Container */}
        <div className={styles.formContainer}>
          <BookForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            loading={loading}
          />
        </div>
      </div>
    </AdminLayout>
  );
};

export default BookCreate;
