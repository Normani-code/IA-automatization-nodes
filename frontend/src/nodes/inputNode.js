import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { InputIcon } from './icons';
import { useStore } from '../store';

export const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');
  const [currValue, setCurrValue] = useState(data?.inputValue || '');

  const handleNameChange = (e) => {
    const val = e.target.value;
    setCurrName(val);
    updateNodeField(id, 'inputName', val);
  };

  const handleTypeChange = (e) => {
    const val = e.target.value;
    setInputType(val);
    updateNodeField(id, 'inputType', val);
  };

  const handleValueChange = (e) => {
    const val = e.target.value;
    setCurrValue(val);
    updateNodeField(id, 'inputValue', val);
  };

  const handles = [
    { type: 'source', position: Position.Right, id: `${id}-value`, label: 'Value' }
  ];

  return (
    <BaseNode
      id={id}
      title="Input"
      color="#10b981" // emerald
      icon={<InputIcon />}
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
          <select value={inputType} onChange={handleTypeChange} className="node-select">
            <option value="Text">Text</option>
            <option value="Number">Number</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
      <div className="node-control-group">
        <label className="node-label">
          <span>Value</span>
          <input 
            type={inputType === 'Number' ? 'number' : 'text'} 
            className="node-input"
            value={currValue} 
            onChange={handleValueChange} 
            placeholder={inputType === 'Number' ? '0' : 'Enter value...'}
          />
        </label>
      </div>
    </BaseNode>
  );
};
