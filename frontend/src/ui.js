// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { ApiNode } from './nodes/apiNode';
import { DbNode } from './nodes/dbNode';
import { TimerNode } from './nodes/timerNode';
import { RouterNode } from './nodes/routerNode';
import { AgentNode } from './nodes/agentNode';
import { GroupNode } from './nodes/groupNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  apiNode: ApiNode,
  dbNode: DbNode,
  timerNode: TimerNode,
  routerNode: RouterNode,
  agentNode: AgentNode,
  groupNode: GroupNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  isDrawingSection: state.isDrawingSection,
  setIsDrawingSection: state.setIsDrawingSection,
});

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect,
      isDrawingSection,
      setIsDrawingSection
    } = useStore(selector, shallow);

    const [drawStart, setDrawStart] = useState(null);
    const [drawCurrent, setDrawCurrent] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseDown = (e) => {
      if (e.button !== 0) return; // Only allow left clicks
      const rect = reactFlowWrapper.current.getBoundingClientRect();
      const pos = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      setDrawStart(pos);
      setDrawCurrent(pos);
    };

    const handleMouseMove = (e) => {
      const rect = reactFlowWrapper.current.getBoundingClientRect();
      const pos = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      setMousePos(pos);
      if (drawStart) {
        setDrawCurrent(pos);
      }
    };

    const handleMouseUp = () => {
      if (!drawStart || !drawCurrent) return;

      const startProjected = reactFlowInstance.project(drawStart);
      const currentProjected = reactFlowInstance.project(drawCurrent);

      const x = Math.min(startProjected.x, currentProjected.x);
      const y = Math.min(startProjected.y, currentProjected.y);
      const width = Math.abs(startProjected.x - currentProjected.x);
      const height = Math.abs(startProjected.y - currentProjected.y);

      // Require minimum size of 20x20 to create a section
      if (width > 20 && height > 20) {
        const id = getNodeID('groupNode');
        addNode({
          id,
          type: 'groupNode',
          position: { x, y },
          data: { id, title: 'New Section' },
          style: { width, height, zIndex: -1 },
          dragHandle: '.group-node-header'
        });
      }

      setDrawStart(null);
      setDrawCurrent(null);
      setIsDrawingSection(false);
    };

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
              ...(type === 'groupNode' ? { style: { width: 280, height: 180, zIndex: -1 }, dragHandle: '.group-node-header' } : {})
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance, addNode, getNodeID]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <>
        <div ref={reactFlowWrapper} style={{width: '100%', height: '100%', position: 'relative'}}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
                panOnDrag={!isDrawingSection}
                zoomOnScroll={!isDrawingSection}
                zoomOnPinch={!isDrawingSection}
                zoomOnDoubleClick={!isDrawingSection}
                nodesDraggable={!isDrawingSection}
                nodesConnectable={!isDrawingSection}
                elementsSelectable={!isDrawingSection}
            >
                <Background color="#aaa" gap={gridSize} />
                <Controls />
                <MiniMap />
            </ReactFlow>

            {/* Drawing Mode Overlay */}
            {isDrawingSection && (
              <div 
                className="drawing-overlay"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  zIndex: 200,
                  cursor: 'none',
                  background: 'transparent',
                }}
              />
            )}

            {/* Glowing Purple Cursor Pointer */}
            {isDrawingSection && (
              <div 
                className="custom-purple-cursor"
                style={{
                  position: 'absolute',
                  left: mousePos.x,
                  top: mousePos.y,
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: '#a855f7',
                  border: '2px solid #ffffff',
                  boxShadow: '0 0 12px 2px rgba(168, 85, 247, 0.8), 0 4px 10px rgba(0, 0, 0, 0.4)',
                  pointerEvents: 'none',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 10001,
                }}
              />
            )}

            {/* Drawing Bounding Box Preview */}
            {isDrawingSection && drawStart && drawCurrent && (
              <div 
                style={{
                  position: 'absolute',
                  left: Math.min(drawStart.x, drawCurrent.x),
                  top: Math.min(drawStart.y, drawCurrent.y),
                  width: Math.abs(drawStart.x - drawCurrent.x),
                  height: Math.abs(drawStart.y - drawCurrent.y),
                  border: '2.5px dashed #a855f7',
                  background: 'rgba(168, 85, 247, 0.08)',
                  borderRadius: 14,
                  pointerEvents: 'none',
                  zIndex: 10000,
                  boxShadow: '0 0 15px rgba(168, 85, 247, 0.1)',
                }}
              />
            )}
        </div>
        </>
    )
}
