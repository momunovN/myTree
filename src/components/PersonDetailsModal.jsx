import React from 'react';

const PersonDetailsModal = ({ person, treeData, onClose, onEdit }) => {
  if (!person) return null;

  const formatDate = (dateString) => {
    if (!dateString) return 'Не указана';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('ru-RU');
    } catch (error) {
      return 'Неверная дата';
    }
  };

  const calculateAge = (birthDate, deathDate) => {
    if (!birthDate) return null;
    
    try {
      const birth = new Date(birthDate);
      const end = deathDate ? new Date(deathDate) : new Date();
      
      let years = end.getFullYear() - birth.getFullYear();
      let months = end.getMonth() - birth.getMonth();
      
      if (months < 0) {
        years--;
        months += 12;
      }
      
      return deathDate ? `(прожил ${years} лет)` : `(${years} лет)`;
    } catch (error) {
      return null;
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Информация о человеке</h2>
          <button 
            onClick={onClose}
            style={{ 
              background: 'none', 
              border: 'none', 
              fontSize: '1.5rem', 
              cursor: 'pointer',
              color: '#666'
            }}
          >
            ×
          </button>
        </div>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {/* Основная информация */}
          <div className="info-section">
            <h3 style={{ color: '#2E8B57', marginBottom: '0.5rem' }}>👤 Основная информация</h3>
            <p><strong>Имя:</strong> {person.name}</p>
            {person.isRoot && treeData?.rootPerson?.region && (
              <p><strong>Регион/Племя:</strong> {treeData.rootPerson.region}</p>
            )}
            {person.generation && (
              <p><strong>Поколение:</strong> {person.generation}</p>
            )}
          </div>

          {/* Даты жизни */}
          <div className="info-section">
            <h3 style={{ color: '#2E8B57', marginBottom: '0.5rem' }}>📅 Даты жизни</h3>
            <p>
              <strong>Дата рождения:</strong> {formatDate(person.birthDate)}
              {person.birthDate && calculateAge(person.birthDate, person.deathDate)}
            </p>
            {person.deathDate && (
              <p><strong>Дата смерти:</strong> {formatDate(person.deathDate)}</p>
            )}
          </div>

          {/* Семейная информация */}
          <div className="info-section">
            <h3 style={{ color: '#2E8B57', marginBottom: '0.5rem' }}>👨‍👩‍👧‍👦 Семья</h3>
            {person.spouse && (
              <p><strong>Супруг(а):</strong> {person.spouse}</p>
            )}
          </div>

          {/* Биография */}
          {person.bio && (
            <div className="info-section">
              <h3 style={{ color: '#2E8B57', marginBottom: '0.5rem' }}>📖 Биография</h3>
              <p style={{ 
                lineHeight: '1.5', 
                background: '#f9f9f9', 
                padding: '1rem', 
                borderRadius: '4px',
                whiteSpace: 'pre-wrap'
              }}>
                {person.bio}
              </p>
            </div>
          )}

          {/* Для корневого человека */}
          {person.isRoot && treeData?.rootPerson?.bio && (
            <div className="info-section">
              <h3 style={{ color: '#2E8B57', marginBottom: '0.5rem' }}>📖 Биография основателя</h3>
              <p style={{ 
                lineHeight: '1.5', 
                background: '#f9f9f9', 
                padding: '1rem', 
                borderRadius: '4px',
                whiteSpace: 'pre-wrap'
              }}>
                {treeData.rootPerson.bio}
              </p>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button 
            className="btn btn-primary"
            onClick={() => onEdit(person)}
          >
            Редактировать
          </button>
          <button 
            className="btn btn-secondary"
            onClick={onClose}
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonDetailsModal;