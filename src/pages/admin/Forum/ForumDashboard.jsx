import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Badge } from '../../../components/ui';
import { mockForumPosts, mockCategories } from '../../../data/mock/mockForumPosts';
import styles from './ForumDashboard.module.css';

const ForumIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 8C1 8 3.5 3 8 3C12.5 3 15 8 15 8C15 8 12.5 13 8 13C3.5 13 1 8 1 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 2L10 6L13 3L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 2L10 6L6 10L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 6L6 10L2 14L4 14L10 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ForumDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPosts(mockForumPosts);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const totalPosts = posts.length;
  const totalViews = posts.reduce((sum, p) => sum + p.viewCount, 0);
  const totalComments = posts.reduce((sum, p) => sum + p.commentCount, 0);
  const pinnedPosts = posts.filter(p => p.isPinned).length;

  const getCategoryById = (categoryId) => {
    return mockCategories.find(c => c.id === categoryId) || { name: 'Khác', color: '#6b7280' };
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Quản lý diễn đàn</h1>
          <p className={styles.subtitle}>Quản lý bài viết và nội dung diễn đàn</p>
        </div>
        <Button variant="primary">Tạo danh mục</Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span>Quản trị</span>
        <span className={styles.separator}>/</span>
        <span>Diễn đàn</span>
      </div>

      <div className={styles.kpiRow}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#eff6ff' }}>
            <ForumIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{totalPosts}</span>
            <span className={styles.kpiLabel}>Tổng bài viết</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#f0fdf4' }}>
            <EyeIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{totalViews}</span>
            <span className={styles.kpiLabel}>Lượt xem</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#fef3c7' }}>
            <span style={{ color: '#f59e0b', fontWeight: 'bold', fontSize: '24px' }}>C</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{totalComments}</span>
            <span className={styles.kpiLabel}>Bình luận</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#faf5ff' }}>
            <PinIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{pinnedPosts}</span>
            <span className={styles.kpiLabel}>Bài ghim</span>
          </div>
        </div>
      </div>

      <div className={styles.categories}>
        <h3 className={styles.sectionTitle}>Danh mục</h3>
        <div className={styles.categoryGrid}>
          {mockCategories.map(category => (
            <div key={category.id} className={styles.categoryCard}>
              <div 
                className={styles.categoryDot}
                style={{ backgroundColor: category.color }}
              />
              <div className={styles.categoryInfo}>
                <span className={styles.categoryName}>{category.name}</span>
                <span className={styles.categoryCount}>{category.postCount} bài viết</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.postsList}>
        <h3 className={styles.sectionTitle}>Bài viết gần đây</h3>
        <div className={styles.postsGrid}>
          {posts.map(post => {
            const category = getCategoryById(post.category);
            return (
              <div 
                key={post.id} 
                className={styles.postCard}
                onClick={() => navigate(`/admin/forum/${post.id}`)}
              >
                <div className={styles.postHeader}>
                  <div 
                    className={styles.postCategory}
                    style={{ backgroundColor: `${category.color}20`, color: category.color }}
                  >
                    {category.name}
                  </div>
                  {post.isPinned && (
                    <span className={styles.pinnedBadge}>
                      <PinIcon /> Ghim
                    </span>
                  )}
                  {post.isLocked && (
                    <span className={styles.lockedBadge}>Khoá</span>
                  )}
                </div>
                <h4 className={styles.postTitle}>{post.title}</h4>
                <p className={styles.postExcerpt}>{post.content.substring(0, 100)}...</p>
                <div className={styles.postMeta}>
                  <span className={styles.postAuthor}>{post.author.name}</span>
                  <span className={styles.postStats}>
                    <EyeIcon /> {post.viewCount} • {post.commentCount} bình luận
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ForumDashboard;
