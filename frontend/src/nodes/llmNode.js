import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { LlmIcon } from './icons';
import { useStore } from '../store';

const PRESETS = {
  'classify-emails': {
    name: 'Classify Emails',
    prompt: 'Classify the following email into one of these categories: [Support, Sales, Billing, Spam]. Return only the category as a JSON string.',
  },
  'extract-invoices': {
    name: 'Extract Invoice Data',
    prompt: 'Analyze the invoice text and extract the following fields: [Date, Total, Vendor, TaxID, Currency]. Return the result as a structured JSON object.',
  },
  'support-tickets': {
    name: 'Categorize Support Tickets',
    prompt: 'Classify the support ticket according to its urgency (Low, Medium, High, Critical) and responsible department (IT, Sales, Billing, Product). Return a JSON.',
  },
  'auto-replies': {
    name: 'Generate Auto-Replies',
    prompt: 'Generate a cordial and professional auto-reply for the customer based on their previous query and ticket status. Keep the response brief.',
  },
  'analyze-forms': {
    name: 'Analyze Forms',
    prompt: 'Analyze the customer form responses to identify potential complaints or qualified sales leads. Return a list of key insights.',
  },
  'custom': {
    name: 'Custom',
    prompt: '',
  }
};

export const LLMNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [model, setModel] = useState(data?.model || 'gemma-3-4b');
  const [preset, setPreset] = useState(data?.preset || 'classify-emails');
  const [systemInstructions, setSystemInstructions] = useState(
    data?.systemInstructions !== undefined ? data?.systemInstructions : PRESETS['classify-emails'].prompt
  );

  const handleModelChange = (e) => {
    setModel(e.target.value);
    updateNodeField(id, 'model', e.target.value);
  };

  const handlePresetChange = (e) => {
    const selectedPreset = e.target.value;
    setPreset(selectedPreset);
    updateNodeField(id, 'preset', selectedPreset);

    if (selectedPreset !== 'custom') {
      const promptText = PRESETS[selectedPreset].prompt;
      setSystemInstructions(promptText);
      updateNodeField(id, 'systemInstructions', promptText);
    }
  };

  const handleInstructionsChange = (e) => {
    setSystemInstructions(e.target.value);
    updateNodeField(id, 'systemInstructions', e.target.value);
    if (preset !== 'custom') {
      setPreset('custom');
      updateNodeField(id, 'preset', 'custom');
    }
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-system`, style: { top: '30%' }, label: 'System' },
    { type: 'target', position: Position.Left, id: `${id}-prompt`, style: { top: '70%' }, label: 'Prompt' },
    { type: 'source', position: Position.Right, id: `${id}-response`, label: 'Response' }
  ];

  return (
    <BaseNode
      id={id}
      title="LLM"
      color="#6366f1" // indigo
      icon={<LlmIcon />}
      handles={handles}
    >
      <div className="node-control-group">
        <label className="node-label">
          <span>Model</span>
          <select value={model} onChange={handleModelChange} className="node-select">
            <option value="gemma-3-4b">Gemma 3 4B</option>
          </select>
        </label>
      </div>

      <div className="node-control-group">
        <label className="node-label">
          <span>Preset Task</span>
          <select value={preset} onChange={handlePresetChange} className="node-select">
            {Object.keys(PRESETS).map((key) => (
              <option key={key} value={key}>
                {PRESETS[key].name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="node-control-group">
        <label className="node-label">
          <span>System Instructions</span>
          <textarea
            className="node-textarea"
            value={systemInstructions}
            onChange={handleInstructionsChange}
            placeholder="Type the system instructions..."
            rows={4}
            style={{ minHeight: '60px' }}
          />
        </label>
      </div>
    </BaseNode>
  );
};
