import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Controls,
  ReactFlow,
} from "@xyflow/react";
import { useCallback, useState } from "react";

//node box
const initialNodes = [
  { id: "n1", position: { x: 0, y: 0 }, data: { label: "Start 1" } },
  { id: "n2", position: { x: 0, y: 80 }, data: { label: "Node 2" } },
  { id: "n3", position: { x: 300, y: 180 }, data: { label: "Node 3" } },
];

//edge
const initialEdges = [{ id: "n1-n2", source: "n1", target: "n2" }];

function CreateWorkflow() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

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
  return (
    <div className="text-2xl font-light text-purple-500">
      {" "}
      <div className="w-full h-screen bg-gray-800">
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
      <h2>Hehh</h2>
    </div>
  );
}

export default CreateWorkflow;
