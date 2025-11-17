import React, { useState } from 'react';

const AddNodeModal = ({ onClose, onSubmit, parentNode, tree }) => {
  const [formData, setFormData] = useState({
    name: '',
    birthDate: '',
    deathDate: '',
    bio: '',
    spouse: '',
    parentId: parentNode?._id || null
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>
          {parentNode ? `Добавить ребенка для ${parentNode.name}` : 'Добавить человека'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Имя:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Введите полное имя"
            />
          </div>

          <div className="form-group">
            <label>Супруг(а):</label>
            <input
              type="text"
              name="spouse"
              value={formData.spouse}
              onChange={handleChange}
              placeholder="Имя супруга/супруги"
            />
          </div>

          <div className="form-group">
            <label>Дата рождения:</label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Дата смерти:</label>
            <input
              type="date"
              name="deathDate"
              value={formData.deathDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Биография:</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="3"
              placeholder="Дополнительная информация о человеке..."
            />
          </div>

          {parentNode && (
            <div className="form-group">
              <label>Родитель:</label>
              <input
                type="text"
                value={parentNode.name}
                disabled
                style={{ backgroundColor: '#f5f5f5' }}
              />
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary">
              Добавить
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNodeModal;