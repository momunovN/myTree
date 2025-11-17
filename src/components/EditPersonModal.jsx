import React, { useState, useEffect } from 'react';

const EditPersonModal = ({ person, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: '',
    birthDate: '',
    deathDate: '',
    bio: '',
    spouse: '',
    region: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (person) {
      setFormData({
        name: person.name || '',
        birthDate: person.birthDate ? new Date(person.birthDate).toISOString().split('T')[0] : '',
        deathDate: person.deathDate ? new Date(person.deathDate).toISOString().split('T')[0] : '',
        bio: person.bio || '',
        spouse: person.spouse || '',
        region: person.region || ''
      });
    }
  }, [person]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onUpdate({
        ...formData,
        _id: person._id
      });
    } catch (error) {
      console.error('Error updating person:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!person) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Редактировать информацию</h2>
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

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Имя: *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Полное имя"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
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

          {person.isRoot && (
            <div className="form-group">
              <label>Регион/Племя:</label>
              <input
                type="text"
                name="region"
                value={formData.region}
                onChange={handleChange}
                placeholder="Например: Ичкилик"
              />
            </div>
          )}

          <div className="form-group">
            <label>Биография:</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="4"
              placeholder="Расскажите о жизни человека, его достижениях, характере..."
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Сохранение...' : 'Сохранить'}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPersonModal;