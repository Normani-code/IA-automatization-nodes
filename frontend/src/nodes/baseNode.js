import { Fragment } from 'react';
import { Handle } from 'reactflow';
import { useStore } from '../store';

export const BaseNode = ({
  id,
  title,
  color = '#8b5cf6', // default violet
  icon,
  handles = [],
  width,
  height,
  children,
}) => {
  const deleteNode = useStore((state) => state.deleteNode);

  const containerStyle = {
    width: width || 220,
    height: height || 'auto',
    minHeight: height ? 'unset' : 80,
  };

  return (
    <div
      className="base-node-container"
      style={{
        ...containerStyle,
        '--node-accent-color': color,
      }}
    >
      {/* Accent Line on Left */}
      <div className="base-node-accent-bar" />

      {/* Header */}
      <div className="base-node-header">
        <div className="base-node-title-group">
          {icon && <span className="base-node-icon" style={{ color }}>{icon}</span>}
          <span className="base-node-title">{title}</span>
        </div>
        <button
          className="base-node-delete-btn"
          onClick={() => deleteNode(id)}
          title="Delete Node"
        >
          &times;
        </button>
      </div>

      {/* Content */}
      <div className="base-node-content">
        {children}
      </div>

      {/* Handles — rendered directly so React Flow positions them correctly */}
      {handles.map((handle, index) => {
        // Only pass positional overrides (like top %) to the Handle itself
        const handleStyle = {
          background: color,
          border: `2px solid ${color}`,
          width: 10,
          height: 10,
          boxShadow: `0 0 8px ${color}`,
          ...handle.style,
        };

        const isLeft = handle.position === 'left';

        return (
          <Fragment key={handle.id || index}>
            <Handle
              type={handle.type}
              position={handle.position}
              id={handle.id}
              style={handleStyle}
              className={`custom-flow-handle handle-${handle.type}`}
            />
            {handle.label && (
              <span
                className={`handle-label ${isLeft ? 'label-left' : 'label-right'}`}
                style={{ top: handle.style?.top || '50%' }}
              >
                {handle.label}
              </span>
            )}
          </Fragment>
        );
      })}
    </div>
  );
};
