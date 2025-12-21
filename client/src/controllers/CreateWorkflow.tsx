import { useState, useCallback } from "react";
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Controls,
  ReactFlow,
} from "@xyflow/react";
import { TriggerSheet } from "./TriggerSheet";
function CreateWorkflow() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const onNodesChange = useCallback(
    (changes) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    []
  );

  const onEdgesChange = useCallback(
    (changes) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    []
  );

  const onConnect = useCallback(
    (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    []
  );

  const handleTriggerSelect = (trigger) => {
    const newNode = {
      id: `${trigger.id}-${Date.now()}`,
      data: {
        label: trigger.title,
        type: "trigger",
        kind: trigger.id,
      },
      position: { x: 250, y: 50 },
      type: "default",
    };
    setNodes((nds) => [...nds, newNode]);
  };

  return (
    <div className="w-full h-screen flex flex-col">
      <TriggerSheet onSelect={handleTriggerSelect} />

      <div className="flex-1 bg-gray-600">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}

export default CreateWorkflow;
