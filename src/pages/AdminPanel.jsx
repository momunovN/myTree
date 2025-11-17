import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPanel = () => {
  const [pendingTrees, setPendingTrees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingTrees();
  }, []);

  const fetchPendingTrees = async () => {
    try {
      const response = await axios.get('/api/trees/admin/pending');
      setPendingTrees(response.data);
    } catch (error) {
      console.error('Error fetching pending trees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (treeId, status, notes = '') => {
    try {
      await axios.patch(`/api/trees/admin/${treeId}/status`, {
        status,
        adminNotes: notes
      });
      fetchPendingTrees(); // Refresh list
    } catch (error) {
      console.error('Error updating tree status:', error);
    }
  };

  if (loading) {
    return <div className="container">Загрузка...</div>;
  }

  return (
    <div className="container admin-panel">
      <h1>Админ панель</h1>
      
      <div className="pending-trees">
        <h2>Деревья на модерации ({pendingTrees.length})</h2>
        
        {pendingTrees.length === 0 ? (
          <p>Нет деревьев для модерации</p>
        ) : (
          pendingTrees.map(tree => (
            <div key={tree._id} className="tree-item">
              <h3>{tree.treeName}</h3>
              <p>
                <strong>Владелец:</strong> {tree.userId.firstName} {tree.userId.lastName} ({tree.userId.email})
              </p>
              <p>
                <strong>Создано:</strong> {new Date(tree.createdAt).toLocaleDateString()}
              </p>
              <p>
                <strong>Основное лицо:</strong> {tree.rootPerson?.name} 
                {tree.rootPerson?.region && ` (${tree.rootPerson.region})`}
              </p>
              <p>
                <strong>Узлов:</strong> {tree.nodes.length}
              </p>
              
              <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                <button 
                  className="btn btn-primary"
                  onClick={() => handleStatusUpdate(tree._id, 'approved')}
                >
                  Одобрить
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => {
                    const notes = prompt('Причина отклонения:');
                    if (notes) {
                      handleStatusUpdate(tree._id, 'rejected', notes);
                    }
                  }}
                >
                  Отклонить
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminPanel;