import { useState } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
  const { nodes, edges, updateOutputVariables, setViewMode } = useStore((state) => ({
    nodes: state.nodes,
    edges: state.edges,
    updateOutputVariables: state.updateOutputVariables,
    setViewMode: state.setViewMode,
  }));

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8000/pipelines/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error('API Request failed');
      }

      const data = await response.json();
      
      // Update variables in the store
      if (data.outputs) {
        updateOutputVariables(data.outputs);
      }
      
      // Redirect to the outputs results view
      setViewMode('outputs');
      
    } catch (error) {
      console.error('Error running pipeline:', error);
      alert('Error running pipeline. Make sure the backend server is running on http://localhost:8000');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="submit-section">
      <button 
        onClick={handleSubmit} 
        className="submit-btn"
        disabled={isLoading}
        title="Execute the current pipeline with the Gemma 3 model"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin" width="16" height="16" fill="none" viewBox="0 0 24 24" style={{ marginRight: '6px' }}>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" style={{ opacity: 0.25 }} />
              <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Running...
          </>
        ) : (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Run Pipeline
          </>
        )}
      </button>
    </div>
  );
};
