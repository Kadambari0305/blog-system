import { Link } from 'react-router-dom';
import { PenSquare } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 50, padding: '1rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary), #a855f7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block'
          }}>
            DevBlog
          </div>
        </Link>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/create" className="btn btn-primary">
            <PenSquare size={18} />
            <span>Write Post</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
