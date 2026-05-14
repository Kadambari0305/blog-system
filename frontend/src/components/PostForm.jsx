import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Save } from 'lucide-react';

const PostForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({ title: '', content: '', author: '' });
  const [loading, setLoading] = useState(isEditMode);

  useEffect(() => {
    if (isEditMode) {
      const fetchPost = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/api/posts/${id}`);
          setFormData({ title: res.data.title, content: res.data.content, author: res.data.author });
        } catch (err) {
          console.error('Error fetching post:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchPost();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await axios.put(`http://localhost:5000/api/posts/${id}`, formData);
        navigate(`/posts/${id}`);
      } else {
        await axios.post('http://localhost:5000/api/posts', formData);
        navigate('/');
      }
    } catch (err) {
      console.error('Error saving post:', err);
    }
  };

  if (loading) return <div className="page-container container"><p style={{textAlign: 'center'}}>Loading form...</p></div>;

  return (
    <div className="page-container container animate-fade-in" style={{ maxWidth: '800px' }}>
      <Link to={isEditMode ? `/posts/${id}` : '/'} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        <ArrowLeft size={16} /> Back
      </Link>

      <div className="glass" style={{ padding: '3rem', borderRadius: '1rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>{isEditMode ? 'Edit Post' : 'Create New Post'}</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-input"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter post title"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="author">Author</label>
            <input
              type="text"
              id="author"
              name="author"
              className="form-input"
              value={formData.author}
              onChange={handleChange}
              placeholder="Your name (optional)"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="content">Content</label>
            <textarea
              id="content"
              name="content"
              className="form-textarea"
              value={formData.content}
              onChange={handleChange}
              required
              placeholder="Write your post content here..."
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            <Save size={18} />
            {isEditMode ? 'Save Changes' : 'Publish Post'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostForm;
