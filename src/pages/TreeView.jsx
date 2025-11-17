import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ForceGraph from '../components/ForceGraph';
import AddNodeModal from '../components/AddNodeModal';
import PersonDetailsModal from '../components/PersonDetailsModal';
import EditPersonModal from '../components/EditPersonModal';

const TreeView = () => {
  const { id } = useParams();
  const [tree, setTree] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedPerson, setSelectedPerson] = useState(null);

  useEffect(() => {
    fetchTree();
  }, [id]);

  const fetchTree = async () => {
    try {
      const response = await axios.get(`/api/trees/${id}`);
      setTree(response.data);
    } catch (error) {
      console.error('Error fetching tree:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNode = async (nodeData) => {
    try {
      await axios.post(`/api/trees/${id}/nodes`, nodeData);
      fetchTree(); // Refresh tree data
      setShowAddModal(false);
      setSelectedNode(null);
      alert('Человек успешно добавлен в древо!');
    } catch (error) {
      console.error('Error adding node:', error);
      alert('Ошибка при добавлении человека: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleNodeClick = (person, action = 'view') => {
    console.log('Node clicked:', person, 'Action:', action);
    
    setSelectedPerson(person);
    
    if (action === 'addChild') {
      // Добавление ребенка
      setSelectedNode(person);
      setShowAddModal(true);
    } else {
      // Просмотр информации
      setShowDetailsModal(true);
    }
  };

  const handleEditPerson = (person) => {
    setSelectedPerson(person);
    setShowDetailsModal(false);
    setShowEditModal(true);
  };
  
const handleUpdatePerson = async (updatedData) => {
  try {
    console.log('Updating person:', updatedData);

    if (updatedData._id === 'root') {
      // Update root person
      const response = await axios.put(`/api/trees/${id}`, {
        rootPerson: updatedData
      });
      console.log('Root updated:', response.data);
    } else {
      // Update regular node
      const response = await axios.put(`/api/trees/${id}/nodes/${updatedData._id}`, updatedData);
      console.log('Node updated:', response.data);
    }
    
    fetchTree(); // Refresh tree data
    setShowEditModal(false);
    setSelectedPerson(null);
    
    alert('Данные успешно обновлены!');
  } catch (error) {
    console.error('Error updating person:', error);
    console.error('Error response:', error.response);
    alert('Ошибка при обновлении данных: ' + (error.response?.data?.error || error.message));
  }
};

  if (loading) {
    return <div className="container">Загрузка дерева...</div>;
  }

  if (!tree) {
    return <div className="container">Дерево не найдено</div>;
  }

  return (
    <div className="container dashboard">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <h1>{tree.treeName}</h1>
          <p>Статус: 
            <span className={`status status-${tree.status}`} style={{ marginLeft: '0.5rem' }}>
              {tree.status === 'pending' && 'На проверке'}
              {tree.status === 'approved' && 'Одобрено'}
              {tree.status === 'rejected' && 'Отклонено'}
            </span>
          </p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => {
            setSelectedNode(null);
            setShowAddModal(true);
          }}
        >
          Добавить человека
        </button>
      </div>

      <div style={{ 
        background: '#e8f5e8', 
        padding: '10px 15px', 
        borderRadius: '5px', 
        marginBottom: '1rem',
        borderLeft: '4px solid #2E8B57'
      }}>
        <strong>💡 Подсказка:</strong> Используйте <kbd>Ctrl+клик</kbd> или <kbd>Правый клик</kbd> на человеке чтобы быстро добавить ребенка
      </div>

      <div className="tree-container">
        <ForceGraph 
          treeData={tree} 
          onNodeClick={handleNodeClick}
        />
      </div>

      {showAddModal && (
        <AddNodeModal
          onClose={() => {
            setShowAddModal(false);
            setSelectedNode(null);
          }}
          onSubmit={handleAddNode}
          parentNode={selectedNode}
          tree={tree}
        />
      )}

      {showDetailsModal && selectedPerson && (
        <PersonDetailsModal
          person={selectedPerson}
          treeData={tree}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedPerson(null);
          }}
          onEdit={handleEditPerson}
        />
      )}

      {showEditModal && selectedPerson && (
        <EditPersonModal
          person={selectedPerson}
          onClose={() => {
            setShowEditModal(false);
            setSelectedPerson(null);
          }}
          onUpdate={handleUpdatePerson}
        />
      )}
    </div>
  );
};

export default TreeView;