import { useState } from 'react';
import { NodeResizer } from 'reactflow';
import { useStore } from '../store';

export const GroupNode = ({ id, data, selected }) => {
  const deleteNode = useStore((state) => state.deleteNode);
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [title, setTitle] = useState(data?.title || 'Section');

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    updateNodeField(id, 'title', val);
  };

  return (
    <div className="group-node-container">
      <NodeResizer 
        color="#a855f7" 
        minWidth={160} 
        minHeight={100} 
        isVisible={selected}
      />
      {/* Title/Header Block */}
      <div className="group-node-header">
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          className="group-node-title-input"
          placeholder="Section Name..."
        />
        <button
          className="group-node-delete-btn"
          onClick={() => deleteNode(id)}
          title="Delete Section"
        >
          &times;
        </button>
      </div>
      {/* Visual resizable canvas container */}
      <div className="group-node-box" />
    </div>
  );
};
