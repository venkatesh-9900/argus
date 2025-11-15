import { Link } from 'react-router-dom';
import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="page-wrapper">
      {/* ===================== NAVBAR ===================== */}
      <header className="shared-header">
        <div className="shared-nav-container">
          {/* Logo and link to Home */}
          <Link to="/" className="shared-logo-block">
            <img src="/img/logo.png" alt="Argus Logo" />
            <div className="shared-logo-text">
              <span className="shared-title">Argus Intelligence Platform</span>
            </div>
          </Link>

          {/* Signup Button */}
          <Link to="/signup" className="shared-signup-btn">
            Sign Up
          </Link>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}