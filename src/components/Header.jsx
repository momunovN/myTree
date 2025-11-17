import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo">
            <Link to="/">7 Ата</Link>
          </div>
          <ul className="nav-links">
            {user ? (
              <>
                <li><Link to="/dashboard">Мои деревья</Link></li>
                <li><Link to="/profile">Профиль</Link></li>
                {user.role === 'admin' && (
                  <li><Link to="/admin">Админ панель</Link></li>
                )}
                <li>
                  <button 
                    onClick={handleLogout}
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: 'white', 
                      cursor: 'pointer' 
                    }}
                  >
                    Выйти
                  </button>
                </li>
              </>
            ) : (
              <>
                <li><Link to="/login">Войти</Link></li>
                <li><Link to="/register">Регистрация</Link></li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;