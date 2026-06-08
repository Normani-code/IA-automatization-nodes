import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { AgentIcon } from './icons';
import { useStore } from '../store';

export const AgentNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [persona, setPersona] = useState(data?.persona || 'Customer Support');
  const [temperature, setTemperature] = useState(data?.temperature || 0.7);

  const handlePersonaChange = (e) => {
    setPersona(e.target.value);
    updateNodeField(id, 'persona', e.target.value);
  };

  const handleTempChange = (e) => {
    const val = parseFloat(e.target.value) || 0;
    setTemperature(val);
    updateNodeField(id, 'temperature', val);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-prompt`, style: { top: '35%' }, label: 'Prompt' },
    { type: 'target', position: Position.Left, id: `${id}-memory`, style: { top: '70%' }, label: 'Memory' },
    { type: 'source', position: Position.Right, id: `${id}-output`, label: 'Output' }
  ];

  return (
    <BaseNode
      id={id}
      title="AI Agent"
      color="#f97316" // orange
      icon={<AgentIcon />}
      handles={handles}
    >
      <div className="node-control-group">
        <label className="node-label">
          <span>Persona</span>
          <select value={persona} onChange={handlePersonaChange} className="node-select">
            <option value="Customer Support">Customer Support</option>
            <option value="Research Assistant">Research Assistant</option>
            <option value="Coding Companion">Coding Companion</option>
            <option value="Creative Writer">Creative Writer</option>
          </select>
        </label>
      </div>
      <div className="node-control-group">
        <label className="node-label flex-row">
          <span>Temperature: <b>{temperature}</b></span>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.1"
            className="node-slider"
            value={temperature} 
            onChange={handleTempChange} 
          />
        </label>
      </div>
    </BaseNode>
  );
};
