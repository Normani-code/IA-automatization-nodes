import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { OutputIcon } from './icons';
import { useStore } from '../store';

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  const handleNameChange = (e) => {
    const val = e.target.value;
    setCurrName(val);
    updateNodeField(id, 'outputName', val);
  };

  const handleTypeChange = (e) => {
    const val = e.target.value;
    setOutputType(val);
    updateNodeField(id, 'outputType', val);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-value`, label: 'Value' }
  ];

  return (
    <BaseNode
      id={id}
      title="Output"
      color="#f59e0b" // amber
      icon={<OutputIcon />}
      handles={handles}
    >
      <div className="node-control-group">
        <label className="node-label">
          <span>Name</span>
          <input 
            type="text" 
            className="node-input"
            value={currName} 
            onChange={handleNameChange} 
          />
        </label>
      </div>
      <div className="node-control-group">
        <label className="node-label">
          <span>Type</span>
          <select value={outputType} onChange={handleTypeChange} className="node-select">
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
