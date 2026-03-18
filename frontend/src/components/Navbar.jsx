import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/api';
import { Terminal, LogOut, ChartBar, BookOpen, User, ShieldCheck } from 'lucide-react';

const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  
  const isAdmin = () => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.is_admin === 1;
    } catch {
      return false;
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [theme]);

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    navigate('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <ChartBar size={18} />, auth: true },
    { name: 'Learn', path: '/learn', icon: <BookOpen size={18} />, auth: true },
    { name: 'Compiler', path: '/compiler', icon: <Terminal size={18} />, auth: true },
    { name: 'Practice', path: '/practice', icon: <BookOpen size={18} />, auth: true },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container nav-content">
        <Link to={isAuthenticated ? "/dashboard" : "/"} className="logo">
          <div className="logo-icon">
            <Terminal size={22} color="white" />
          </div>
          <span className="logo-text">Preparation <span className="gradient-text">AI</span></span>
        </Link>
        
        <div className="nav-actions">
          {isAuthenticated && (
            <div className="nav-links-group desktop-only">
              {navLinks.map(link => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className={`nav-link-item ${location.pathname === link.path ? 'nav-active' : ''}`}
                >
                  <span className="link-icon">{link.icon}</span>
                  <span className="link-text">{link.name}</span>
                  {location.pathname === link.path && <div className="active-glow" />}
                </Link>
              ))}
              {isAdmin() && (
                <Link 
                  to="/admin" 
                  className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
                  style={{ color: 'var(--warning)' }}
                >
                  <ShieldCheck size={18} />
                  <span>Admin</span>
                </Link>
              )}
            </div>
          )}

          <div className="nav-utils">
            {isAuthenticated ? (
              <button onClick={handleLogout} className="btn btn-secondary logout-btn">
                <LogOut size={16} />
                <span className="desktop-only">Logout</span>
              </button>
            ) : (
              location.pathname !== '/login' && <Link to="/login" className="btn btn-primary">Sign In</Link>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--nav-height);
          display: flex;
          align-items: center;
          z-index: 1000;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          border-bottom: 1px solid transparent;
        }

        .navbar-scrolled {
          background: rgba(5, 5, 16, 0.4);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          height: var(--nav-height);
          margin: 1rem 2rem;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
        }

        .navbar-scrolled .nav-content {
          padding: 0 1.5rem;
        }

        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          z-index: 10;
        }

        .logo-icon {
          background: var(--primary-gradient);
          padding: 8px;
          border-radius: 12px;
          display: flex;
          box-shadow: 0 4px 15px var(--primary-glow);
        }

        .logo-text {
          font-family: var(--font-heading);
          color: var(--text-main);
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-links-group {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          background: rgba(15, 23, 42, 0.4);
          padding: 6px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
        }

        .nav-link-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 10px 20px;
          border-radius: 14px;
          color: var(--text-dim);
          text-decoration: none;
          font-weight: 600;
          font-size: 0.95rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
        }

        .nav-link-item:hover {
          color: white;
          background: rgba(255, 255, 255, 0.03);
        }

        .nav-link-item.nav-active {
          color: white;
          background: rgba(99, 102, 241, 0.15);
        }

        .link-icon {
          display: flex;
          align-items: center;
          transition: transform 0.3s;
        }

        .nav-link-item:hover .link-icon {
          transform: translateY(-2px);
          color: var(--primary);
        }

        .active-glow {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 2px;
          background: var(--primary-gradient);
          border-radius: 10px;
          box-shadow: 0 0 10px var(--primary);
        }

        .nav-utils {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .logout-btn {
          padding: 10px 18px;
          font-size: 0.85rem;
          border-radius: 12px;
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.1);
          border-color: rgba(239, 68, 68, 0.2);
          color: var(--error) !important;
        }

        @media (max-width: 992px) {
          .desktop-only { display: none; }
          .nav-actions { gap: 1rem; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
