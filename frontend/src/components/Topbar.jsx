import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBell, FiUser, FiSearch, FiMail, FiLogOut } from 'react-icons/fi';
import { authService } from '../modules/auth/services/authService';
import '../styles/topbar.css';

export default function Topbar() {
  const navigate = useNavigate();
  const userData = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Buscar..." 
            className="search-input"
          />
        </div>
      </div>

      <div className="topbar-right">
        <div className="notification-badge">
          <button className="icon-btn" aria-label="notificaciones">
            <FiBell size={20} />
            <span className="badge">5</span>
          </button>
        </div>

        <div className="divider"></div>

        <div className="profile-section">
          <button className="profile-button" aria-label="perfil">
            <div className="avatar">
              <FiUser size={20} />
            </div>
            <div className="profile-info">
              <span className="name">{userData?.nombre || 'Usuario'}</span>
              <span className="role">{userData?.rol || 'Sin rol'}</span>
            </div>
          </button>
          
          <button onClick={handleLogout} className="logout-button">
            <FiLogOut size={18} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </header>
  );
}
