import { useState, useEffect, useRef } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './baseNode';
import { TextIcon } from './icons';
import { useStore } from '../store';

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const cleanUpNodeEdges = useStore((state) => state.cleanUpNodeEdges);
  const updateNodeInternals = useUpdateNodeInternals();
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [dims, setDims] = useState({ width: 220, height: 110 });
  const textareaRef = useRef(null);

  // Update React Flow internals and clean up orphaned edges when handles change
  useEffect(() => {
    updateNodeInternals(id);
    const allowedTargetHandles = variables.map((varName) => `${id}-${varName}`);
    cleanUpNodeEdges(id, allowedTargetHandles);
  }, [id, variables, updateNodeInternals, cleanUpNodeEdges]);

  // Parse variables and calculate sizes when text changes
  useEffect(() => {
    // 1. Variable extraction: matches valid JS variable names within {{ }}
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...currText.matchAll(regex)];
    const uniqueVars = Array.from(new Set(matches.map((m) => m[1])));
    setVariables(uniqueVars);

    // 2. Dynamic sizing calculation
    let calculatedHeight = 110;
    if (textareaRef.current) {
      // Temporarily set inline style height to 0 to get accurate scrollHeight
      const originalStyleHeight = textareaRef.current.style.height;
      textareaRef.current.style.height = '0px';
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = originalStyleHeight;

      // Add padding and header height
      calculatedHeight = Math.max(110, Math.min(450, scrollHeight + 75));
    }

    const lines = currText.split('\n');
    const maxLineLen = Math.max(...lines.map((l) => l.length), 10);
    // Limit width so it doesn't get ridiculously wide for long text
    const calculatedWidth = Math.max(220, Math.min(450, maxLineLen * 7.5 + 40));

    setDims({ width: calculatedWidth, height: calculatedHeight });
    updateNodeField(id, 'text', currText);
  }, [currText, id, updateNodeField]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Construct handles: standard output on right, and dynamic inputs on left
  const dynamicHandles = variables.map((varName, idx) => ({
    type: 'target',
    position: Position.Left,
    id: `${id}-${varName}`,
    style: { top: `${((idx + 1) * 100) / (variables.length + 1)}%` },
    label: varName,
  }));

  const handles = [
    ...dynamicHandles,
    { type: 'source', position: Position.Right, id: `${id}-output`, label: 'Output' }
  ];

  return (
    <BaseNode
      id={id}
      title="Text"
      color="#06b6d4" // cyan
      icon={<TextIcon />}
      handles={handles}
      width={dims.width}
      height={dims.height}
    >
      <div className="node-control-group text-node-group">
        <label className="node-label">
          <span>Text content</span>
          <textarea
            ref={textareaRef}
            className="node-textarea"
            value={currText}
            onChange={handleTextChange}
            placeholder="Type text and use {{variable}} for dynamic inputs..."
            style={{
              height: dims.height - 75, // perfectly fit the container padding
            }}
          />
        </label>
      </div>
    </BaseNode>
  );
};
