import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { ApiIcon } from './icons';
import { useStore } from '../store';

export const ApiNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [url, setUrl] = useState(data?.url || 'https://api.example.com/data');
  const [method, setMethod] = useState(data?.method || 'GET');

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
    updateNodeField(id, 'url', e.target.value);
  };

  const handleMethodChange = (e) => {
    setMethod(e.target.value);
    updateNodeField(id, 'method', e.target.value);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-url`, style: { top: '35%' }, label: 'URL' },
    { type: 'target', position: Position.Left, id: `${id}-headers`, style: { top: '70%' }, label: 'Headers' },
    { type: 'source', position: Position.Right, id: `${id}-response`, label: 'Response' }
  ];

  return (
    <BaseNode
      id={id}
      title="API Request"
      color="#3b82f6" // blue
      icon={<ApiIcon />}
      handles={handles}
    >
      <div className="node-control-group">
        <label className="node-label">
          <span>Endpoint URL</span>
          <input 
            type="text" 
            className="node-input"
            value={url} 
            onChange={handleUrlChange} 
          />
        </label>
      </div>
      <div className="node-control-group">
        <label className="node-label">
          <span>Method</span>
          <select value={method} onChange={handleMethodChange} className="node-select">
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
