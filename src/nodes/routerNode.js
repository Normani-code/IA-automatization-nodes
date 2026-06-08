import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { RouterIcon } from './icons';
import { useStore } from '../store';

export const RouterNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [operator, setOperator] = useState(data?.operator || '==');
  const [value, setValue] = useState(data?.value || '');

  const handleOperatorChange = (e) => {
    setOperator(e.target.value);
    updateNodeField(id, 'operator', e.target.value);
  };

  const handleValueChange = (e) => {
    setValue(e.target.value);
    updateNodeField(id, 'value', e.target.value);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input`, label: 'Input' },
    { type: 'source', position: Position.Right, id: `${id}-true`, style: { top: '35%' }, label: 'True' },
    { type: 'source', position: Position.Right, id: `${id}-false`, style: { top: '70%' }, label: 'False' }
  ];

  return (
    <BaseNode
      id={id}
      title="Conditional Router"
      color="#d946ef" // fuchsia
      icon={<RouterIcon />}
      handles={handles}
    >
      <div className="node-control-group">
        <label className="node-label">
          <span>Operator</span>
          <select value={operator} onChange={handleOperatorChange} className="node-select">
            <option value="==">Equals (==)</option>
            <option value="!=">Not Equals (!=)</option>
            <option value=">">Greater Than (&gt;)</option>
            <option value="<">Less Than (&lt;)</option>
            <option value="contains">Contains</option>
          </select>
        </label>
      </div>
      <div className="node-control-group">
        <label className="node-label">
          <span>Value to Compare</span>
          <input 
            type="text" 
            className="node-input"
            value={value} 
            onChange={handleValueChange} 
            placeholder="e.g. active"
          />
        </label>
      </div>
    </BaseNode>
  );
};
