import { useState } from 'react';
import StudentLayout from '../../../../components/layout/StudentLayout/StudentLayout';
import { Card, Badge, Button, Input, Select } from '../../../../components/ui';
import { Modal, Pagination } from '../../../../components/common';
import { mockBooks } from '../../../../data/mock/mockBooks';
import { mockCategories } from '../../../../data/mock/mockCategories';
import { mockAuthors } from '../../../../data/mock/mockAuthors';
import styles from './BookCatalog.module.css';

const BookCatalog = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedAuthor, setSelectedAuthor] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [selectedBook, setSelectedBook] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isBorrowModalOpen, setIsBorrowModalOpen] = useState(false);
  const [borrowNotes, setBorrowNotes] = useState('');

  // Lookups for category and author names
  const categoryMap = Object.fromEntries(mockCategories.map(c => [c.id, c.name]));
  const authorMap = Object.fromEntries(mockAuthors.map(a => [a.id, a.name]));

  // Filter books
  const filteredBooks = mockBooks.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (authorMap[book.authorId] || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || book.categoryId === selectedCategory;
    const matchesAuthor = !selectedAuthor || book.authorId === selectedAuthor;
    return matchesSearch && matchesCategory && matchesAuthor;
  });

  // Pagination
  const totalPages = Math.ceil(filteredBooks.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedBooks = filteredBooks.slice(startIndex, endIndex);

  const categoryOptions = [
    { value: '', label: 'Tất cả danh mục' },
    ...mockCategories.map((cat) => ({ value: cat.id, label: cat.name })),
  ];

  const authorOptions = [
    { value: '', label: 'Tất cả tác giả' },
    ...mockAuthors.map((a) => ({ value: a.id, label: a.name })),
  ];

  const handleViewDetails = (book) => {
    setSelectedBook(book);
    setIsDetailModalOpen(true);
  };

  const handleBorrowRequest = () => {
    setIsDetailModalOpen(false);
    setIsBorrowModalOpen(true);
  };

  const submitBorrowRequest = () => {
    alert(`Yêu cầu mượn sách "${selectedBook.title}" đã được gửi thành công!`);
    setIsBorrowModalOpen(false);
    setBorrowNotes('');
  };

  return (
    <StudentLayout>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Danh mục sách</h1>
          <p className={styles.subtitle}>
            Khám phá kho sách phong phú của thư viện trường
          </p>
        </div>

        {/* Search & Filters */}
        <Card className={styles.filterCard}>
          <Card.Body>
            <div className={styles.filters}>
              <div className={styles.searchWrapper}>
                <Input
                  placeholder="Tìm kiếm theo tên sách, tác giả..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  icon={() => (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  )}
                />
              </div>
              <div className={styles.filterGroup}>
                <Select
                  options={categoryOptions}
                  value={selectedCategory}
                  onChange={(value) => {
                    setSelectedCategory(value);
                    setCurrentPage(1);
                  }}
                  placeholder="Danh mục"
                />
                <Select
                  options={authorOptions}
                  value={selectedAuthor}
                  onChange={(value) => {
                    setSelectedAuthor(value);
                    setCurrentPage(1);
                  }}
                  placeholder="Tác giả"
                />
              </div>
            </div>
            <div className={styles.filterResults}>
              <span className={styles.resultCount}>
                Tìm thấy <strong>{filteredBooks.length}</strong> sách
              </span>
            </div>
          </Card.Body>
        </Card>

        {/* Book Grid */}
        {paginatedBooks.length === 0 ? (
          <Card className={styles.emptyState}>
            <Card.Body>
              <div className={styles.emptyContent}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  <line x1="9" y1="9" x2="15" y2="9" />
                  <line x1="9" y1="13" x2="15" y2="13" />
                </svg>
                <h3>Không tìm thấy sách</h3>
                <p>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
              </div>
            </Card.Body>
          </Card>
        ) : (
          <div className={styles.bookGrid}>
            {paginatedBooks.map((book) => (
              <Card key={book.id} className={styles.bookCard} hoverable>
                <div className={styles.bookCover}>
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className={styles.coverImage}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/200x280/e2e8f0/94a3b8?text=N/A';
                    }}
                  />
                  <Badge
                    variant={book.availableCopies > 0 ? 'success' : 'danger'}
                    className={styles.availabilityBadge}
                  >
                    {book.availableCopies > 0 ? 'Còn sách' : 'Hết sách'}
                  </Badge>
                </div>
                <Card.Body className={styles.bookContent}>
                  <h3 className={styles.bookTitle}>{book.title}</h3>
                  <p className={styles.bookAuthor}>{authorMap[book.authorId] || book.authorId}</p>
                  <p className={styles.bookCategory}>{categoryMap[book.categoryId] || book.categoryId}</p>
                  <div className={styles.bookMeta}>
                    <span className={styles.metaItem}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                      </svg>
                      {book.availableCopies}/{book.totalCopies}
                    </span>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                    disabled={book.availableCopies === 0}
                    onClick={() => handleViewDetails(book)}
                  >
                    {book.availableCopies > 0 ? 'Xem chi tiết' : 'Không khả dụng'}
                  </Button>
                </Card.Body>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        {filteredBooks.length > 0 && (
          <div className={styles.paginationWrapper}>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              pageSize={pageSize}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setCurrentPage(1);
              }}
              totalItems={filteredBooks.length}
            />
          </div>
        )}
      </div>

      {/* Book Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={selectedBook?.title}
        size="lg"
      >
        {selectedBook && (
          <div className={styles.bookDetail}>
            <div className={styles.detailMain}>
              <div className={styles.detailCover}>
                <img
                  src={selectedBook.coverImage}
                  alt={selectedBook.title}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/200x280/e2e8f0/94a3b8?text=N/A';
                  }}
                />
              </div>
              <div className={styles.detailInfo}>
                <div className={styles.detailHeader}>
                  <Badge
                    variant={selectedBook.availableCopies > 0 ? 'success' : 'danger'}
                  >
                    {selectedBook.availableCopies > 0 ? 'Còn sách' : 'Hết sách'}
                  </Badge>
                  <span className={styles.detailCopies}>
                    {selectedBook.availableCopies}/{selectedBook.totalCopies} cuốn
                  </span>
                </div>
                <h3 className={styles.detailTitle}>{selectedBook.title}</h3>
                <p className={styles.detailAuthor}>Tác giả: {authorMap[selectedBook.authorId] || selectedBook.authorId}</p>
                <p className={styles.detailPublisher}>
                  Nhà xuất bản: {selectedBook.publisherId}
                </p>
                <p className={styles.detailYear}>Năm: {selectedBook.publishYear}</p>
                <p className={styles.detailCategory}>
                  <strong>Danh mục:</strong> {categoryMap[selectedBook.categoryId] || selectedBook.categoryId}
                </p>
                <p className={styles.detailLocation}>
                  <strong>Vị trí:</strong> {selectedBook.location}
                </p>
                <p className={styles.detailDescription}>{selectedBook.description}</p>
                <Button
                  variant="primary"
                  disabled={selectedBook.availableCopies === 0}
                  onClick={handleBorrowRequest}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}>
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  Yêu cầu mượn sách
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Borrow Request Modal */}
      <Modal
        isOpen={isBorrowModalOpen}
        onClose={() => setIsBorrowModalOpen(false)}
        title="Yêu cầu mượn sách"
        size="md"
        footer={
          <div className={styles.modalFooter}>
            <Button variant="secondary" onClick={() => setIsBorrowModalOpen(false)}>
              Hủy bỏ
            </Button>
            <Button variant="primary" onClick={submitBorrowRequest}>
              Gửi yêu cầu
            </Button>
          </div>
        }
      >
        {selectedBook && (
          <div className={styles.borrowForm}>
            <div className={styles.borrowBookInfo}>
              <img
                src={selectedBook.coverImage}
                alt={selectedBook.title}
                className={styles.borrowCover}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/80x100/e2e8f0/94a3b8?text=N/A';
                }}
              />
              <div className={styles.borrowBookDetails}>
                <h4>{selectedBook.title}</h4>
                <p>{authorMap[selectedBook.authorId] || selectedBook.authorId}</p>
              </div>
            </div>
            <div className={styles.borrowNote}>
              <label className={styles.noteLabel}>Ghi chú (tùy chọn)</label>
              <textarea
                className={styles.noteTextarea}
                placeholder="Nhập ghi chú nếu có..."
                value={borrowNotes}
                onChange={(e) => setBorrowNotes(e.target.value)}
                rows={4}
              />
            </div>
            <div className={styles.borrowInfo}>
              <p>
                <strong>Thời gian mượn tối đa:</strong> 14 ngày
              </p>
              <p>
                <strong>Ngày hết hạn:</strong> {new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('vi-VN')}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </StudentLayout>
  );
};

export default BookCatalog;
