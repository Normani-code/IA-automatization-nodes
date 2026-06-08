import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { DbIcon } from './icons';
import { useStore } from '../store';

export const DbNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [dialect, setDialect] = useState(data?.dialect || 'PostgreSQL');
  const [query, setQuery] = useState(data?.query || 'SELECT * FROM users LIMIT 10;');

  const handleDialectChange = (e) => {
    setDialect(e.target.value);
    updateNodeField(id, 'dialect', e.target.value);
  };

  const handleQueryChange = (e) => {
    setQuery(e.target.value);
    updateNodeField(id, 'query', e.target.value);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-query`, label: 'Query' },
    { type: 'source', position: Position.Right, id: `${id}-results`, label: 'Results' }
  ];

  return (
    <BaseNode
      id={id}
      title="Database Query"
      color="#f43f5e" // rose
      icon={<DbIcon />}
      handles={handles}
    >
      <div className="node-control-group">
        <label className="node-label">
          <span>Dialect</span>
          <select value={dialect} onChange={handleDialectChange} className="node-select">
            <option value="PostgreSQL">PostgreSQL</option>
            <option value="MySQL">MySQL</option>
            <option value="SQLite">SQLite</option>
            <option value="MongoDB">MongoDB</option>
          </select>
        </label>
      </div>
      <div className="node-control-group">
        <label className="node-label">
          <span>SQL Query</span>
          <input 
            type="text"
            className="node-input"
            value={query} 
            onChange={handleQueryChange} 
          />
        </label>
      </div>
    </BaseNode>
  );
};
