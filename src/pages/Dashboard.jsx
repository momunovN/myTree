import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import CreateTreeModal from '../components/CreateTreeModal';

const Dashboard = () => {
  const [trees, setTrees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchTrees();
  }, []);

  const fetchTrees = async () => {
    try {
      const response = await axios.get('/api/trees/my-trees');
      setTrees(response.data);
    } catch (error) {
      console.error('Error fetching trees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTree = async (treeData) => {
    try {
      const response = await axios.post('/api/trees', treeData);
      setTrees([response.data, ...trees]);
      setShowModal(false);
    } catch (error) {
      console.error('Error creating tree:', error);
    }
  };

  if (loading) {
    return <div className="container">Загрузка...</div>;
  }

  return (
    <div className="container dashboard">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Мои семейные деревья</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          Создать новое древо
        </button>
      </div>

      {trees.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <p>У вас пока нет семейных деревьев.</p>
          <button 
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            Создать первое древо
          </button>
        </div>
      ) : (
        <div className="tree-grid">
          {trees.map(tree => (
            <div key={tree._id} className="tree-card">
              <h3>{tree.treeName}</h3>
              <p>Создано: {new Date(tree.createdAt).toLocaleDateString()}</p>
              <p>
                Статус:{' '}
                <span className={`status status-${tree.status}`}>
                  {tree.status === 'pending' && 'На проверке'}
                  {tree.status === 'approved' && 'Одобрено'}
                  {tree.status === 'rejected' && 'Отклонено'}
                </span>
              </p>
              <p>Узлов: {tree.nodes.length}</p>
              <div style={{ marginTop: '1rem' }}>
                <Link to={`/tree/${tree._id}`} className="btn btn-primary">
                  Просмотреть
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <CreateTreeModal
          onClose={() => setShowModal(false)}
          onSubmit={handleCreateTree}
        />
      )}
    </div>
  );
};

export default Dashboard;