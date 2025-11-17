import React, { useState } from 'react';

const CreateTreeModal = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    treeName: '',
    rootPerson: {
      name: '',
      birthDate: '',
      deathDate: '',
      bio: '',
      region: ''
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('rootPerson.')) {
      const field = name.split('.')[1];
      setFormData({
        ...formData,
        rootPerson: {
          ...formData.rootPerson,
          [field]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Создать новое семейное древо</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Название древа:</label>
            <input
              type="text"
              name="treeName"
              value={formData.treeName}
              onChange={handleChange}
              required
              placeholder="Например: Древо семьи Ибрагимовых"
            />
          </div>

          <h4 style={{ margin: '1rem 0' }}>Основное лицо (корень древа)</h4>
          
          <div className="form-group">
            <label>Имя основного лица:</label>
            <input
              type="text"
              name="rootPerson.name"
              value={formData.rootPerson.name}
              onChange={handleChange}
              required
              placeholder="Например: Доолос"
            />
          </div>

          <div className="form-group">
            <label>Регион:</label>
            <input
              type="text"
              name="rootPerson.region"
              value={formData.rootPerson.region}
              onChange={handleChange}
              placeholder="Например: Ичкилик"
            />
          </div>

          <div className="form-group">
            <label>Дата рождения:</label>
            <input
              type="date"
              name="rootPerson.birthDate"
              value={formData.rootPerson.birthDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Дата смерти:</label>
            <input
              type="date"
              name="rootPerson.deathDate"
              value={formData.rootPerson.deathDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Биография:</label>
            <textarea
              name="rootPerson.bio"
              value={formData.rootPerson.bio}
              onChange={handleChange}
              rows="3"
              placeholder="Краткая информация о человеке..."
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary">
              Создать древо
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

export default CreateTreeModal;