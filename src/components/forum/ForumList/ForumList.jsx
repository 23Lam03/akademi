import { useState, useMemo } from 'react';
import styles from './ForumList.module.css';

const categoryColors = {
  academic: styles.categoryAcademic,
  announcement: styles.categoryAnnouncement,
  activities: styles.categoryActivities,
  support: styles.categorySupport,
};

const categoryLabels = {
  academic: 'Học thuật',
  announcement: 'Thông báo',
  activities: 'Hoạt động',
  support: 'Hỗ trợ',
};

function ForumList({ posts, categories, onView, onCreate, onLike, onBookmark, loading }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredPosts = useMemo(() => {
    let result = posts || [];

    if (selectedCategory !== 'all') {
      result = result.filter(post => post.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(post =>
        post.title?.toLowerCase().includes(query) ||
        post.content?.toLowerCase().includes(query)
      );
    }

    result = [...result].sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date);
      } else if (sortBy === 'comments') {
        return (b.comments?.length || 0) - (a.comments?.length || 0);
      } else if (sortBy === 'likes') {
        return (b.likes || 0) - (a.likes || 0);
      }
      return 0;
    });

    return result;
  }, [posts, selectedCategory, sortBy, searchQuery]);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredPosts.slice(start, start + itemsPerPage);
  }, [filteredPosts, currentPage]);

  const totalPages = Math.ceil(filteredPosts.length / itemsPerPage);

  const formatTime = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (hours < 1) return 'Vừa xong';
    if (hours < 24) return `${hours} giờ trước`;
    if (days < 7) return `${days} ngày trước`;
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeleton}>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={styles.skeletonCard}></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <h2 className={styles.title}>Diễn đàn</h2>
          <button onClick={onCreate} className={styles.createBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Tạo bài viết
          </button>
        </div>

        {/* Search */}
        <div className={styles.searchContainer}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Tìm kiếm bài viết..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        {/* Category tabs */}
        <div className={styles.categories}>
          <button
            className={`${styles.categoryTab} ${selectedCategory === 'all' ? styles.active : ''}`}
            onClick={() => { setSelectedCategory('all'); setCurrentPage(1); }}
          >
            Tất cả
          </button>
          {categories?.map((cat) => (
            <button
              key={cat.value}
              className={`${styles.categoryTab} ${selectedCategory === cat.value ? styles.active : ''}`}
              onClick={() => { setSelectedCategory(cat.value); setCurrentPage(1); }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className={styles.sortContainer}>
          <span className={styles.sortLabel}>Sắp xếp:</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={styles.sortSelect}>
            <option value="newest">Mới nhất</option>
            <option value="comments">Nhiều bình luận</option>
            <option value="likes">Nhiều like</option>
          </select>
        </div>
      </div>

      {/* Posts */}
      {filteredPosts.length === 0 ? (
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <p>Chưa có bài viết nào</p>
        </div>
      ) : (
        <>
          <div className={styles.postList}>
            {paginatedPosts.map((post) => (
              <div key={post.id} className={`${styles.postCard} ${post.pinned ? styles.pinned : ''}`}>
                {post.pinned && (
                  <span className={styles.pinnedBadge}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Ghim
                  </span>
                )}
                <div className={styles.postHeader}>
                  <div className={styles.authorAvatar}>
                    {post.author?.avatar ? (
                      <img src={post.author.avatar} alt={post.author.name} />
                    ) : (
                      <span>{post.author?.name?.charAt(0) || '?'}</span>
                    )}
                  </div>
                  <div className={styles.authorInfo}>
                    <span className={styles.authorName}>{post.author?.name || 'Người dùng'}</span>
                    <span className={`${styles.categoryBadge} ${categoryColors[post.category] || ''}`}>
                      {categoryLabels[post.category] || post.category}
                    </span>
                  </div>
                  <span className={styles.postTime}>{formatTime(post.createdAt || post.date)}</span>
                </div>

                <h3 className={styles.postTitle} onClick={() => onView?.(post)}>
                  {post.title}
                </h3>

                <div className={styles.postMeta}>
                  <button
                    className={`${styles.metaBtn} ${post.liked ? styles.liked : ''}`}
                    onClick={() => onLike?.(post)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={post.liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                    </svg>
                    <span>{post.likes || 0}</span>
                  </button>
                  <span className={styles.metaItem}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    <span>{post.comments?.length || 0}</span>
                  </span>
                  <button
                    className={`${styles.metaBtn} ${styles.bookmarkBtn} ${post.bookmarked ? styles.bookmarked : ''}`}
                    onClick={() => onBookmark?.(post)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={post.bookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                className={styles.pageBtn}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`${styles.pageBtn} ${currentPage === page ? styles.activePage : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
              <button
                className={styles.pageBtn}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ForumList;
