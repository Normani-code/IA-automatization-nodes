// store.js

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [
      {
        id: 'customInput-1',
        type: 'customInput',
        position: { x: 100, y: 150 },
        data: { 
          id: 'customInput-1', 
          nodeType: 'customInput', 
          inputName: 'input_1', 
          inputType: 'Text',
          inputValue: 'Hi, I bought a subscription but I have not received my access details. My ticket ID is #1024. Thanks.'
        },
      },
      {
        id: 'llm-1',
        type: 'llm',
        position: { x: 350, y: 150 },
        data: { 
          id: 'llm-1', 
          nodeType: 'llm', 
          model: 'gemma-3-4b', 
          preset: 'auto-replies', 
          systemInstructions: 'Generate a cordial and professional auto-reply for the customer based on their previous query and ticket status. Keep the response brief.' 
        },
      },
      {
        id: 'customOutput-1',
        type: 'customOutput',
        position: { x: 650, y: 150 },
        data: { id: 'customOutput-1', nodeType: 'customOutput', outputName: 'output_1', outputType: 'Text' },
      }
    ],
    edges: [
      {
        id: 'e-input-llm',
        source: 'customInput-1',
        sourceHandle: 'customInput-1-value',
        target: 'llm-1',
        targetHandle: 'llm-1-prompt',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' },
      },
      {
        id: 'e-llm-output',
        source: 'llm-1',
        sourceHandle: 'llm-1-response',
        target: 'customOutput-1',
        targetHandle: 'customOutput-1-value',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' },
      }
    ],
    nodeIDs: {
      customInput: 1,
      llm: 1,
      customOutput: 1,
    },
    viewMode: 'canvas', // 'canvas' | 'outputs' | 'pipelines'
    outputVariables: {},
    savedPipelines: [
      {
        name: "Email Classification",
        date: "05/30/2026 14:32",
        nodeIDs: { customInput: 1, llm: 1, customOutput: 1 },
        nodes: [
          { id: 'customInput-1', type: 'customInput', position: { x: 80, y: 140 }, data: { id: 'customInput-1', nodeType: 'customInput', inputName: 'email_input', inputType: 'Text', inputValue: 'Urgent: The main server crashed and is not responding.' } },
          { id: 'llm-1', type: 'llm', position: { x: 340, y: 140 }, data: { id: 'llm-1', nodeType: 'llm', model: 'gemma-3-4b', preset: 'classify-emails', systemInstructions: 'Classify the following email into one of these categories: [Support, Sales, Billing, Spam]. Return only the category as a JSON string.' } },
          { id: 'customOutput-1', type: 'customOutput', position: { x: 620, y: 140 }, data: { id: 'customOutput-1', nodeType: 'customOutput', outputName: 'category_json', outputType: 'Text' } }
        ],
        edges: [
          { id: 'e-input-llm', source: 'customInput-1', sourceHandle: 'customInput-1-value', target: 'llm-1', targetHandle: 'llm-1-prompt', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' } },
          { id: 'e-llm-output', source: 'llm-1', sourceHandle: 'llm-1-response', target: 'customOutput-1', targetHandle: 'customOutput-1-value', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' } }
        ]
      },
      {
        name: "User Feedback Analysis",
        date: "05/29/2026 09:15",
        nodeIDs: { customInput: 1, llm: 1, customOutput: 1 },
        nodes: [
          { id: 'customInput-1', type: 'customInput', position: { x: 80, y: 140 }, data: { id: 'customInput-1', nodeType: 'customInput', inputName: 'feedback_text', inputType: 'Text', inputValue: 'The product is excellent, but the mobile interface could be improved.' } },
          { id: 'llm-1', type: 'llm', position: { x: 340, y: 140 }, data: { id: 'llm-1', nodeType: 'llm', model: 'gemma-3-4b', preset: 'support-tickets', systemInstructions: 'Classify the support ticket according to its urgency (Low, Medium, High, Critical) and responsible department (IT, Sales, Billing, Product). Return a JSON.' } },
          { id: 'customOutput-1', type: 'customOutput', position: { x: 620, y: 140 }, data: { id: 'customOutput-1', nodeType: 'customOutput', outputName: 'analysis_json', outputType: 'Text' } }
        ],
        edges: [
          { id: 'e-input-llm', source: 'customInput-1', sourceHandle: 'customInput-1-value', target: 'llm-1', targetHandle: 'llm-1-prompt', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' } },
          { id: 'e-llm-output', source: 'llm-1', sourceHandle: 'llm-1-response', target: 'customOutput-1', targetHandle: 'customOutput-1-value', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' } }
        ]
      }
    ],
    setViewMode: (mode) => set({ viewMode: mode }),
    updateOutputVariables: (newOutputs) => set((state) => ({
      outputVariables: { ...state.outputVariables, ...newOutputs }
    })),
    savePipeline: (name) => {
      const newPipeline = {
        name,
        nodes: get().nodes,
        edges: get().edges,
        nodeIDs: get().nodeIDs,
        date: new Date().toLocaleString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      };
      set((state) => ({
        savedPipelines: [...state.savedPipelines, newPipeline]
      }));
    },
    loadPipeline: (pipeline) => set({
      nodes: pipeline.nodes,
      edges: pipeline.edges,
      nodeIDs: pipeline.nodeIDs,
      viewMode: 'canvas'
    }),
    deleteSavedPipeline: (index) => set((state) => ({
      savedPipelines: state.savedPipelines.filter((_, i) => i !== index)
    })),
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    deleteNode: (nodeId) => {
        set({
            nodes: get().nodes.filter((node) => node.id !== nodeId),
            edges: get().edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
        });
    },
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    onConnect: (connection) => {
      set({
        edges: addEdge({...connection, type: 'smoothstep', animated: true, markerEnd: {type: MarkerType.Arrow, height: '20px', width: '20px'}}, get().edges),
      });
    },
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            node.data = { ...node.data, [fieldName]: fieldValue };
          }
  
          return node;
        }),
      });
    },
    cleanUpNodeEdges: (nodeId, allowedTargetHandles) => {
      set({
        edges: get().edges.filter((edge) => {
          if (edge.target === nodeId) {
            return allowedTargetHandles.includes(edge.targetHandle);
          }
          return true;
        }),
      });
    },
    isDrawingSection: false,
    setIsDrawingSection: (isDrawing) => set({ isDrawingSection: isDrawing }),
  }));
