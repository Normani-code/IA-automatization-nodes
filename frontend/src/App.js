import { useState } from 'react';
import { useStore } from './store';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { AnimatedBackground } from './AnimatedBackground';

const OutputVariableCard = ({ name, value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="output-card">
      <div className="output-card-header">
        <span className="output-card-title">{name}</span>
        <button onClick={handleCopy} className={`copy-btn ${copied ? 'copied' : ''}`}>
          {copied ? (
            <>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Copied!</span>
            </>
          ) : (
            <>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="output-card-value">
        {value || <em style={{ color: '#4b5563' }}>No value generated</em>}
      </div>
    </div>
  );
};

function App() {
  const { 
    isDrawingSection, 
    setIsDrawingSection, 
    viewMode, 
    setViewMode, 
    outputVariables, 
    savedPipelines,
    savePipeline,
    loadPipeline,
    deleteSavedPipeline
  } = useStore((state) => ({
    isDrawingSection: state.isDrawingSection,
    setIsDrawingSection: state.setIsDrawingSection,
    viewMode: state.viewMode,
    setViewMode: state.setViewMode,
    outputVariables: state.outputVariables,
    savedPipelines: state.savedPipelines,
    savePipeline: state.savePipeline,
    loadPipeline: state.loadPipeline,
    deleteSavedPipeline: state.deleteSavedPipeline,
  }));

  const handleAddSection = () => {
    setIsDrawingSection(!isDrawingSection);
  };

  const handleSavePipeline = () => {
    const name = prompt("Enter a name to save this pipeline:");
    if (name && name.trim()) {
      savePipeline(name.trim());
      alert("Pipeline saved successfully!");
    }
  };

  return (
    <div className="app-container">
      <AnimatedBackground />
      {/* App Header */}
      <header className="app-header">
        <div className="logo-section">
          <div className="logo-icon">IA</div>
          <div className="logo-text">IA-nodes</div>
        </div>

        {/* View Navigation Tabs */}
        <nav className="header-tabs">
          <button 
            onClick={() => setViewMode('canvas')} 
            className={`tab-btn ${viewMode === 'canvas' ? 'active' : ''}`}
          >
            Canvas
          </button>
          <button 
            onClick={() => setViewMode('outputs')} 
            className={`tab-btn ${viewMode === 'outputs' ? 'active' : ''}`}
          >
            Outputs ({Object.keys(outputVariables).length})
          </button>
          <button 
            onClick={() => setViewMode('pipelines')} 
            className={`tab-btn ${viewMode === 'pipelines' ? 'active' : ''}`}
          >
            My Pipelines ({savedPipelines.length})
          </button>
        </nav>

        {/* Toolbar & Actions */}
        {viewMode === 'canvas' && (
          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <PipelineToolbar />
            <button 
              onClick={handleAddSection} 
              className={`add-section-btn ${isDrawingSection ? 'active' : ''}`}
              title={isDrawingSection ? "Click and drag on the canvas to draw" : "Create group section"}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeDasharray="3" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
              {isDrawingSection ? 'Drawing...' : 'New Section'}
            </button>
            <button 
              onClick={handleSavePipeline} 
              className="save-pipeline-btn"
              title="Save current pipeline configuration"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              Save
            </button>
            <SubmitButton />
          </div>
        )}

        {viewMode !== 'canvas' && (
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => setViewMode('canvas')} className="back-editor-btn">
              Back to Canvas
            </button>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <div className="main-content-layout" style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        
        {/* VIEW: CANVAS EDITOR */}
        {viewMode === 'canvas' && (
          <main className="canvas-container">
            <PipelineUI />
          </main>
        )}

        {/* VIEW: EXECUTION OUTPUTS */}
        {viewMode === 'outputs' && (
          <div className="outputs-view-container">
            {/* Center Summary Panel */}
            <div className="outputs-main-panel">
              <div className="run-success-card">
                <div className="run-success-icon">✓</div>
                <h2>Execution Completed!</h2>
                <p>Your pipeline has been successfully processed using the local **Gemma 3 4B** model.</p>
                
                <div className="run-metrics-grid">
                  <div className="metric-box">
                    <span className="metric-label">Execution Status</span>
                    <span className="metric-val" style={{ color: '#10b981' }}>COMPLETED</span>
                  </div>
                  <div className="metric-box">
                    <span className="metric-label">LLM Provider</span>
                    <span className="metric-val" style={{ color: '#c084fc' }}>Gemma 3 (Local)</span>
                  </div>
                </div>

                <div className="execution-console">
                  <div className="console-header">Server Console</div>
                  <div className="console-body">
                    <code>[1a26a155] POST /pipelines/run - Status 200 OK</code>
                    <code>[1a26a155] Resolving graph dependencies... OK</code>
                    <code>[1a26a155] Node customInput-1 (input_1): 'Hi, I bought a...'</code>
                    <code>[1a26a155] Loading Gemma 3 (GGUF)... OK</code>
                    <code>[1a26a155] Generating auto-reply in llm-1... OK</code>
                    <code>[1a26a155] Saving value in output_1... OK</code>
                    <code>[1a26a155] Response completed successfully.</code>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar for Variables */}
            <aside className="outputs-sidebar">
              <div className="sidebar-header">
                <h3>Generated Variables</h3>
                <p>Results assigned to Output nodes</p>
              </div>
              <div className="sidebar-list">
                {Object.keys(outputVariables).length > 0 ? (
                  Object.keys(outputVariables).map((key) => (
                    <OutputVariableCard key={key} name={key} value={outputVariables[key]} />
                  ))
                ) : (
                  <div className="empty-sidebar-state">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <p>No variables generated yet. Run the pipeline to see results.</p>
                  </div>
                )}
              </div>
            </aside>
          </div>
        )}

        {/* VIEW: SAVED PIPELINES */}
        {viewMode === 'pipelines' && (
          <div className="pipelines-view-container">
            <div className="pipelines-header-section">
              <h2>My Saved Pipelines</h2>
              <p>History of saved pipeline configurations. You can load them directly to the canvas.</p>
            </div>
            
            {savedPipelines.length > 0 ? (
              <div className="pipelines-grid">
                {savedPipelines.map((pipeline, index) => (
                  <div key={index} className="pipeline-card">
                    <div className="pipeline-card-accent" />
                    <div className="pipeline-card-body">
                      <h3 className="pipeline-card-title">{pipeline.name}</h3>
                      <span className="pipeline-card-date">{pipeline.date}</span>
                      
                      <div className="pipeline-card-stats">
                        <div className="stat-pill">
                          Nodes: {pipeline.nodes.length}
                        </div>
                        <div className="stat-pill">
                          Edges: {pipeline.edges.length}
                        </div>
                      </div>

                      <div className="pipeline-card-actions">
                        <button 
                          onClick={() => loadPipeline(pipeline)} 
                          className="load-pipeline-btn"
                        >
                          Load to Canvas
                        </button>
                        <button 
                          onClick={() => deleteSavedPipeline(index)} 
                          className="delete-pipeline-btn"
                          title="Delete pipeline permanently"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-pipelines-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <h3>No saved pipelines</h3>
                <p>Save your current configuration from the editor using the 'Save' button in the header.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
