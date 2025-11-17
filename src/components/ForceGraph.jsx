import React, { useEffect, useRef, useState } from 'react';
import ForceGraph from 'force-graph';

const ForceGraphComponent = ({ treeData, onNodeClick }) => {
  const graphRef = useRef();
  const [tooltip, setTooltip] = useState({ show: false, content: '', x: 0, y: 0 });

  useEffect(() => {
    if (!treeData) return;

    // Prepare graph data
    const nodes = treeData.nodes.map(node => ({
      id: node._id,
      name: node.name,
      generation: node.generation,
      data: node // Сохраняем все данные узла
    }));

    const links = treeData.nodes
      .filter(node => node.parentId)
      .map(node => ({
        source: node.parentId,
        target: node._id
      }));

    // Add root person if exists
    if (treeData.rootPerson && treeData.rootPerson.name) {
      nodes.unshift({
        id: 'root',
        name: treeData.rootPerson.name,
        generation: 1,
        isRoot: true,
        data: treeData.rootPerson
      });

      // Link root to first generation nodes
      treeData.nodes
        .filter(node => !node.parentId && node._id)
        .forEach(node => {
          links.unshift({
            source: 'root',
            target: node._id
          });
        });
    }

    const graph = ForceGraph()(graphRef.current)
      .graphData({ nodes, links })
      .nodeLabel(node => {
        // Базовая информация для тултипа
        let label = node.name;
        if (node.data && node.data.birthDate) {
          const birthYear = new Date(node.data.birthDate).getFullYear();
          label += `\nРод. ${birthYear}`;
        }
        if (node.data && node.data.spouse) {
          label += `\nСупруг(а): ${node.data.spouse}`;
        }
        if (node.isRoot) {
          label += '\n👑 Основатель древа';
        }
        return label;
      })
      .nodeColor(node => node.isRoot ? '#2E8B57' : '#4682B4')
      .nodeRelSize(8)
      .linkColor(() => 'rgba(0,0,0,0.2)')
      .linkWidth(2)
      .onNodeClick((node, event) => {
        // Получаем оригинальное событие мыши
        const mouseEvent = event || window.event;
        
        if (mouseEvent.ctrlKey || mouseEvent.metaKey) {
          // Ctrl+click для добавления ребенка
          if (node.isRoot) {
            const fullNodeData = { _id: 'root', ...node.data, isRoot: true };
            onNodeClick(fullNodeData, 'addChild');
          } else {
            const fullNodeData = treeData.nodes.find(n => n._id === node.id);
            if (fullNodeData) {
              onNodeClick(fullNodeData, 'addChild');
            }
          }
        } else {
          // Обычный клик для просмотра информации
          if (node.isRoot) {
            onNodeClick({ _id: 'root', ...node.data, isRoot: true }, 'view');
          } else {
            const fullNodeData = treeData.nodes.find(n => n._id === node.id);
            if (fullNodeData) {
              onNodeClick(fullNodeData, 'view');
            }
          }
        }
      })
      .onNodeRightClick((node, event) => {
        // Правый клик для быстрого добавления ребенка
        event.preventDefault();
        if (node.isRoot) {
          const fullNodeData = { _id: 'root', ...node.data, isRoot: true };
          onNodeClick(fullNodeData, 'addChild');
        } else {
          const fullNodeData = treeData.nodes.find(n => n._id === node.id);
          if (fullNodeData) {
            onNodeClick(fullNodeData, 'addChild');
          }
        }
      })
      .onNodeHover(node => {
        // Показываем/скрываем тултип при наведении
        if (node) {
          const tooltipContent = createTooltipContent(node);
          setTooltip({ 
            show: true, 
            content: tooltipContent,
            x: node.x,
            y: node.y
          });
        } else {
          setTooltip({ show: false, content: '', x: 0, y: 0 });
        }
      })
      .onNodeDragEnd(node => {
        node.fx = node.x;
        node.fy = node.y;
      });

    // Добавляем инструкцию для пользователя
    const graphElement = graphRef.current;
    const instruction = document.createElement('div');
    instruction.innerHTML = `
      <div style="
        position: absolute; 
        top: 10px; 
        left: 10px; 
        background: rgba(255,255,255,0.9); 
        padding: 10px; 
        border-radius: 5px; 
        font-size: 12px; 
        border-left: 3px solid #2E8B57;
        max-width: 200px;
      ">
        <strong>Управление:</strong><br>
        • Клик - информация<br>
        • Ctrl+клик - добавить ребенка<br>
        • Правый клик - добавить ребенка
      </div>
    `;
    graphElement.appendChild(instruction);

    // Cleanup
    return () => {
      if (graphElement && instruction.parentNode) {
        graphElement.removeChild(instruction);
      }
      graph._destructor();
    };
  }, [treeData, onNodeClick]);

  const createTooltipContent = (node) => {
    let content = `<strong>${node.name}</strong>`;
    
    if (node.data) {
      if (node.data.birthDate) {
        const birthYear = new Date(node.data.birthDate).getFullYear();
        content += `<br/>📅 Род. ${birthYear}`;
      }
      
      if (node.data.deathDate) {
        const deathYear = new Date(node.data.deathDate).getFullYear();
        content += `<br/>✝️ Ум. ${deathYear}`;
      }
      
      if (node.data.spouse) {
        content += `<br/>💑 Супруг(а): ${node.data.spouse}`;
      }
      
      if (node.data.region) {
        content += `<br/>📍 ${node.data.region}`;
      }
      
      if (node.generation) {
        content += `<br/>👨‍👩‍👧‍👦 Поколение: ${node.generation}`;
      }

      if (node.isRoot) {
        content += `<br/>👑 Основатель древа`;
      }
    }
    
    // Добавляем подсказку по управлению
    content += `<br/><br/><small>📌 Ctrl+клик или правый клик чтобы добавить ребенка</small>`;
    
    return content;
  };

  return (
    <div style={{ position: 'relative' }}>
      <div 
        ref={graphRef} 
        id="graph" 
        style={{ 
          width: '100%', 
          height: '600px', 
          border: '1px solid #ddd',
          borderRadius: '8px',
          background: '#fafafa'
        }}
      />
      
      {/* Тулутип при наведении */}
      {tooltip.show && (
        <div 
          style={{
            position: 'absolute',
            left: tooltip.x + 10,
            top: tooltip.y - 10,
            background: 'rgba(0, 0, 0, 0.9)',
            color: 'white',
            padding: '10px 14px',
            borderRadius: '6px',
            fontSize: '13px',
            pointerEvents: 'none',
            zIndex: 1000,
            maxWidth: '280px',
            transform: 'translateY(-100%)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            border: '1px solid #444',
            lineHeight: '1.4'
          }}
          dangerouslySetInnerHTML={{ __html: tooltip.content }}
        />
      )}
    </div>
  );
};

export default ForceGraphComponent;