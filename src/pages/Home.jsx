import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="container">
      <div style={{ 
        textAlign: 'center', 
        padding: '4rem 0',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        borderRadius: '10px',
        marginTop: '2rem'
      }}>
        <h1 style={{ 
          fontSize: '3rem', 
          color: '#2E8B57',
          marginBottom: '1rem'
        }}>
          7 Ата
        </h1>
        <p style={{ 
          fontSize: '1.5rem', 
          color: '#555',
          marginBottom: '2rem'
        }}>
          Сохраните историю вашей семьи на 7 поколений
        </p>
        
        {user ? (
          <div>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
              Добро пожаловать, {user.firstName}!
            </p>
            <Link to="/dashboard" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
              Перейти к моим деревьям
            </Link>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
              Присоединяйтесь к нам, чтобы сохранить ваше семейное наследие
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/register" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
                Начать сейчас
              </Link>
              <Link to="/login" className="btn btn-secondary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
                Войти
              </Link>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', margin: '4rem 0' }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h3 style={{ color: '#2E8B57' }}>📜 Сохраните историю</h3>
          <p>Записывайте информацию о ваших предках для будущих поколений</p>
        </div>
        
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h3 style={{ color: '#2E8B57' }}>🌳 Визуализируйте связи</h3>
          <p>Смотрите ваше семейное древо в виде интерактивной схемы</p>
        </div>
        
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h3 style={{ color: '#2E8B57' }}>👨‍👩‍👧‍👦 Объедините семью</h3>
          <p>Делитесь информацией с родственниками и дополняйте вместе</p>
        </div>
      </div>
    </div>
  );
};

export default Home;