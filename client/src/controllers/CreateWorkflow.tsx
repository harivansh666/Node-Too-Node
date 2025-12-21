//
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
  type OnConnect,
  type OnEdgesChange,
  // type OnNodesChange,
} from "@xyflow/react";
import { useCallback, useState } from "react";
import { TriggerSheet } from "./TriggerSheet";

//node box
// const initialNodes = [
//   { id: "n1", position: { x: 0, y: 0 }, data: { label: "Start 1" } },
//   { id: "n2", position: { x: 0, y: 80 }, data: { label: "Node 2" } },
//   { id: "n3", position: { x: 300, y: 180 }, data: { label: "Node 3" } },
// ];

// //edge
// const initialEdges = [{ id: "n1-n2", source: "n1", target: "n2" }];

export type NodeKind = "Action" | "Trigger";

type NodeType = {
  id: string;
  data: {
    type: "Action" | "Trigger";
    kind: "Price-Trigger" | "Time-Trigger" | "lighter";
    label: string;
  };
  position: { x: number; y: number };
};

function CreateWorkflow() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  console.log(nodes);
  const onNodesChange = useCallback(
    (changes: any) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    []
  );
  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    []
  );
  const onConnect: OnConnect = useCallback(
    (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    []
  );
  return (
    <div className="text-2xl font-light text-purple-500">
      {" "}
      {!nodes.length && (
        <TriggerSheet
          onSelect={(TriggersData) => {
            setNodes([
              ...nodes,
              {
                id: `${TriggersData.id}${Math.random().toString()}`,
                data: {
                  type: TriggersData.kind,
                  kind: TriggersData.kind,
                  label: TriggersData.kind,
                },
                position: { x: 0, y: 0 },
              },
            ]);
          }}
        />
      )}
      <div className="w-full h-screen">
        <ReactFlow
          className="text-blue-800"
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
