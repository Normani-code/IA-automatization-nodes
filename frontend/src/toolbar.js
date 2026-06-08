import { DraggableNode } from './draggableNode';
import { InputIcon, OutputIcon, LlmIcon, TextIcon, ApiIcon, DbIcon, TimerIcon, RouterIcon, AgentIcon } from './nodes/icons';

export const PipelineToolbar = () => {
  return (
    <div className="toolbar-dock">
      <DraggableNode type="customInput" label="Input" icon={<InputIcon />} />
      <DraggableNode type="llm" label="LLM" icon={<LlmIcon />} />
      <DraggableNode type="customOutput" label="Output" icon={<OutputIcon />} />
      <DraggableNode type="text" label="Text" icon={<TextIcon />} />
      <DraggableNode type="apiNode" label="API" icon={<ApiIcon />} />
      <DraggableNode type="dbNode" label="Database" icon={<DbIcon />} />
      <DraggableNode type="timerNode" label="Timer" icon={<TimerIcon />} />
      <DraggableNode type="routerNode" label="Router" icon={<RouterIcon />} />
      <DraggableNode type="agentNode" label="AI Agent" icon={<AgentIcon />} />
    </div>
  );
};
