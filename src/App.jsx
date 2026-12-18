
import { useState, useRef, useEffect } from 'react';
import './App.css';

// Component hiển thị từng bài viết
function PostItem({ post, onLike }) {
  return (
    <div className="post-card">
      <div className="post-header">
        <strong className="author-name">{post.author}</strong>{' '}
        <span className="post-time">{post.time}</span>
      </div>

      <p className="post-content">{post.content}</p>

      <div className="post-footer">
        <span className="like-count">
          {post.likes} lượt thích
        </span>

        <button
          className="btn-like"
          onClick={() => onLike(post.id)}
          disabled={post.liked}
        >
          {post.liked ? 'Đã thích' : 'Thích'}
        </button>
      </div>
    </div>
  );
}

// Chuẩn hóa và lọc dữ liệu
function sanitizeData(value) {
  return value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Component chính
function App() {
  const [showFeed, setShowFeed] = useState(true);

  // Danh sách bài viết
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Nguyễn Minh Anh',
      time: '08:30',
      content: 'Hôm nay bắt đầu học React!',
      likes: 4,
      liked: false,
    },
    {
      id: 2,
      author: 'Trần Quốc Bảo',
      time: '09:15',
      content: 'Mình vừa tạo Component đầu tiên.',
      likes: 7,
      liked: false,
    },
    {
      id: 3,
      author: 'Lê Hoài Nam',
      time: '10:00',
      content: 'Props giúp tái sử dụng giao diện.',
      likes: 2,
      liked: false,
    },
    {
      id: 4,
      author: 'Phạm Thu Hà',
      time: '11:20',
      content: 'State thay đổi, giao diện cập nhật.',
      likes: 9,
      liked: false,
    },
    {
      id: 5,
      author: 'Võ Gia Huy',
      time: '13:45',
      content: 'Cùng xây dựng Letters Social Mini!',
      likes: 3,
      liked: false,
    },
  ]);

  // Controlled Component
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});

  // Uncontrolled Component
  const authorRef = useRef(null);
  const contentRef = useRef(null);
  const [uncontrolledResult, setUncontrolledResult] = useState('');

  // Tự động cập nhật tiêu đề trình duyệt
  useEffect(() => {
    document.title = `Letters Social Mini (${posts.length} bài viết)`;
  }, [posts.length]);

  // Xử lý thích bài viết
  const handleLike = (id) => {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === id && !post.liked
          ? {
              ...post,
              likes: post.likes + 1,
              liked: true,
            }
          : post
      )
    );
  };

  // Xử lý đăng bài bằng Controlled Component
  const handleSubmit = (e) => {
    e.preventDefault();

    // Làm sạch dữ liệu trước khi lưu
    const cleanAuthor = sanitizeData(author);
    const cleanContent = sanitizeData(content);

    // Kiểm tra dữ liệu
    const newErrors = {};

    if (!cleanAuthor) {
      newErrors.author = 'Vui lòng nhập tên người đăng!';
    } else if (cleanAuthor.length < 2) {
      newErrors.author = 'Tên phải có ít nhất 2 ký tự!';
    } else if (cleanAuthor.length > 30) {
      newErrors.author = 'Tên không được vượt quá 30 ký tự!';
    }

    if (!cleanContent) {
      newErrors.content = 'Vui lòng nhập nội dung bài viết!';
    } else if (cleanContent.length < 5) {
      newErrors.content = 'Nội dung phải có ít nhất 5 ký tự!';
    } else if (cleanContent.length > 300) {
      newErrors.content = 'Nội dung không được vượt quá 300 ký tự!';
    }

    setErrors(newErrors);

    // Nếu có lỗi thì dừng
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Tạo bài viết mới
    const newPost = {
      id: Date.now(),
      author: cleanAuthor,
      time: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      content: cleanContent,
      likes: 0,
      liked: false,
    };

    // Cập nhật state theo nguyên tắc bất biến
    setPosts((currentPosts) => [newPost, ...currentPosts]);

    // Xóa nội dung form
    setAuthor('');
    setContent('');
    setErrors({});
  };

  // Xử lý Uncontrolled Component bằng useRef
  const handleUncontrolledSubmit = (e) => {
    e.preventDefault();

    const cleanAuthor = sanitizeData(authorRef.current.value);
    const cleanContent = sanitizeData(contentRef.current.value);

    if (!cleanAuthor || !cleanContent) {
      setUncontrolledResult('Vui lòng nhập đầy đủ thông tin!');
      return;
    }

    setUncontrolledResult(
      `Đã lấy dữ liệu bằng useRef: ${cleanAuthor} - ${cleanContent}`
    );

    authorRef.current.value = '';
    contentRef.current.value = '';
  };

  return (
    <div className="app-wrapper">

      {/* Header */}
      <header className="app-header">
        <h1>Letters Social Mini</h1>
        <p>Bảng tin lớp Ứng dụng Web</p>
      </header>

      <main className="main-container">

        {/* Form đăng bài Controlled Component */}
        <section className="form-section">
          <h2>Đăng bài viết mới</h2>

          <form onSubmit={handleSubmit} noValidate>

            <div className="form-group">
              <label>Tên người đăng</label>

              <input
                type="text"
                placeholder="Nhập tên của bạn..."
                value={author}
                onChange={(e) => {
                  setAuthor(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    author: '',
                  }));
                }}
              />

              {errors.author && (
                <p className="error-message">{errors.author}</p>
              )}
            </div>

            <div className="form-group">
              <label>Nội dung bài viết</label>

              <textarea
                placeholder="Bạn đang nghĩ gì?"
                rows="4"
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    content: '',
                  }));
                }}
              />

              {errors.content && (
                <p className="error-message">{errors.content}</p>
              )}

              <small>{content.length}/300 ký tự</small>
            </div>

            <button type="submit" className="btn-submit">
              Đăng bài
            </button>

          </form>
        </section>

        {/* Form Uncontrolled Component */}
        <section className="form-section">
          <h2>Thực hành Uncontrolled Component (useRef)</h2>

          <form onSubmit={handleUncontrolledSubmit}>
            <div className="form-group">
              <label>Tên người đăng</label>
              <input
                type="text"
                ref={authorRef}
                placeholder="Nhập tên..."
              />
            </div>

            <div className="form-group">
              <label>Nội dung</label>
              <textarea
                ref={contentRef}
                placeholder="Nhập nội dung..."
                rows="3"
              />
            </div>

            <button type="submit" className="btn-submit">
              Kiểm tra useRef
            </button>

            {uncontrolledResult && (
              <p className="result-message">
                {uncontrolledResult}
              </p>
            )}
          </form>
        </section>

        {/* Nút ẩn hiện bảng tin */}
        <button
          className="btn-toggle"
          onClick={() => setShowFeed(!showFeed)}
        >
          {showFeed ? 'Ẩn bảng tin' : 'Hiện bảng tin'}
        </button>

        {/* Bảng tin */}
        {showFeed && (
          <section className="feed-section">
            <h2 className="feed-title">
              Bảng tin ({posts.length} bài viết)
            </h2>

            <div className="post-list">
              {posts.map((post) => (
                <PostItem
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                />
              ))}
            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          © 2026 Letters Social Mini - Bảng tin lớp Ứng dụng Web
        </p>
      </footer>

    </div>
  );
}

export default App;
