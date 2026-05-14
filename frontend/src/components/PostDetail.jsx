import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Clock, User, ArrowLeft, Trash2, Edit } from 'lucide-react';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/posts/${id}`);
        setPost(res.data);
      } catch (err) {
        console.error('Error fetching post:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`http://localhost:5000/api/posts/${id}`);
        navigate('/');
      } catch (err) {
        console.error('Error deleting post:', err);
      }
    }
  };

  if (loading) return <div className="page-container container"><p style={{textAlign: 'center'}}>Loading post...</p></div>;
  if (!post) return <div className="page-container container"><p style={{textAlign: 'center'}}>Post not found.</p></div>;

  return (
    <div className="page-container container animate-fade-in">
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        <ArrowLeft size={16} /> Back to posts
      </Link>
      
      <article className="glass" style={{ padding: '3rem', borderRadius: '1rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{post.title}</h1>
        
        <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-secondary)', marginBottom: '3rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={18}/> {post.author || 'Anonymous'}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={18}/> {new Date(post.createdAt).toLocaleDateString()}</span>
        </div>

        <div style={{ fontSize: '1.125rem', lineHeight: '1.8', whiteSpace: 'pre-wrap', color: 'var(--text-primary)', marginBottom: '3rem' }}>
          {post.content}
        </div>

        <div style={{ display: 'flex', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
          <Link to={`/edit/${post._id}`} className="btn btn-primary">
            <Edit size={16} /> Edit Post
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            <Trash2 size={16} /> Delete Post
          </button>
        </div>
      </article>
    </div>
  );
};

export default PostDetail;
