import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { TimerIcon } from './icons';
import { useStore } from '../store';

export const TimerNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [delay, setDelay] = useState(data?.delay || 5);

  const handleDelayChange = (e) => {
    const val = parseInt(e.target.value, 10) || 0;
    setDelay(val);
    updateNodeField(id, 'delay', val);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-trigger`, label: 'Trigger' },
    { type: 'source', position: Position.Right, id: `${id}-done`, label: 'Done' }
  ];

  return (
    <BaseNode
      id={id}
      title="Timer Delay"
      color="#14b8a6" // teal
      icon={<TimerIcon />}
      handles={handles}
    >
      <div className="node-control-group">
        <label className="node-label">
          <span>Delay (Seconds)</span>
          <input 
            type="number" 
            min="0"
            className="node-input"
            value={delay} 
            onChange={handleDelayChange} 
          />
        </label>
      </div>
      <div className="node-description">
        Pauses flow execution for the specified duration before triggering the next node.
      </div>
    </BaseNode>
  );
};
