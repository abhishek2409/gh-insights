import {
  addEdge,
  Background,
  BackgroundVariant,
  Controls,
  EdgeTypes,
  MiniMap,
  NodeTypes,
  OnConnect,
  OnEdgesChange,
  OnNodesChange,
  ReactFlow,
  useEdgesState,
  useNodesState,
  useReactFlow,
} from "@xyflow/react";
import { DragEvent, MouseEvent, useCallback, useEffect, useRef } from "react";
import { usePipelineContext } from "../hooks/usePipelineContext";
import { DEMO_NODES, DEMO_EDGES } from "../constants/demoDefinitions";
import { NODE_DEFINITIONS } from "../constants/nodeDefinitions";
import { useRunAnimation } from "../hooks/useRunAnimation";
import {
  PipelineNode,
  PipelineEdge,
  PipelineNodeType,
  NodeConfig,
} from "../types/pipeline";
import { downloadPipeline, parsePipeline } from "../utils/importExport";
import { EdgeUpdates, ConfigPanel } from "./ConfigPanel";
import { NodePalette } from "./NodePalette";
import { PipelineToolbar } from "./PipelineToolbar";
import { LabeledEdge } from "./edges/LabeledEdge";
import { ApprovalNode } from "./nodes/ApprovalNode";
import { BuildNode } from "./nodes/BuildNode";
import { ConditionNode } from "./nodes/ConditionNode";
import { DeployNode } from "./nodes/DeployNode";
import { LintNode } from "./nodes/LintNode";
import { NotifyNode } from "./nodes/NotifyNode";
import { TestNode } from "./nodes/TestNode";
import { TriggerNode } from "./nodes/TriggerNode";

const nodeTypes: NodeTypes = {
  trigger: TriggerNode,
  build: BuildNode,
  test: TestNode,
  lint: LintNode,
  deploy: DeployNode,
  notify: NotifyNode,
  condition: ConditionNode,
  approval: ApprovalNode,
};

const edgeTypes: EdgeTypes = {
  labeled: LabeledEdge,
};

export function PipelineCanvas() {
  const { screenToFlowPosition } = useReactFlow();
  const { state, dispatch } = usePipelineContext();
  const dragOverRef = useRef(false);

  const [nodes, setNodes, onNodesChange] =
    useNodesState<PipelineNode>(DEMO_NODES);
  const [edges, setEdges, onEdgesChange] =
    useEdgesState<PipelineEdge>(DEMO_EDGES);

  const { startRun, cancelRun } = useRunAnimation(dispatch);

  useEffect(() => cancelRun, [cancelRun]);

  const onConnect: OnConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            type: "labeled",
            label: "on success", // default label later
          },
          eds,
        ),
      ),
    [setEdges],
  );

  function onDragOver(e: DragEvent) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    dragOverRef.current = true;
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    dragOverRef.current = false;
    const nodeType = e.dataTransfer.getData(
      "application/pipeline-node-type",
    ) as PipelineNodeType;
    if (!nodeType || !NODE_DEFINITIONS[nodeType]) return;

    const position = screenToFlowPosition({ x: e.clientX, y: e.clientY });
    const def = NODE_DEFINITIONS[nodeType];
    const newNode: PipelineNode = {
      id: crypto.randomUUID(),
      type: nodeType,
      position,
      data: {
        label: def.label,
        nodeType,
        config: def.defaultConfig,
        runStatus: "idle",
      },
    };
    setNodes((nds) => [...nds, newNode]);
  }

  const onNodeClick = useCallback(
    (_: MouseEvent, node: PipelineNode) =>
      dispatch({ type: "SET_SELECTED_NODE", payload: node.id }),
    [dispatch],
  );

  const onEdgeClick = useCallback(
    (_: MouseEvent, edge: PipelineEdge) =>
      dispatch({ type: "SET_SELECTED_EDGE", payload: edge.id }),
    [dispatch],
  );

  const onPaneClick = useCallback(() => {
    dispatch({ type: "SET_SELECTED_NODE", payload: null });
    dispatch({ type: "SET_SELECTED_EDGE", payload: null });
  }, [dispatch]);

  function onUpdateLabel(nodeId: string, label: string) {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, label } } : n,
      ),
    );
  }

  function onUpdateDescription(nodeId: string, description: string) {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, description } } : n,
      ),
    );
  }

  function onUpdateConfig(nodeId: string, config: NodeConfig) {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, config } } : n,
      ),
    );
  }

  function onDeleteNode(nodeId: string) {
    setNodes((nds) => nds.filter((n) => n.id !== nodeId));
    setEdges((eds) =>
      eds.filter((e) => e.source !== nodeId && e.target !== nodeId),
    );
    dispatch({ type: "SET_SELECTED_NODE", payload: null });
  }

  function onUpdateEdge(edgeId: string, updates: EdgeUpdates) {
    setEdges((eds) =>
      eds.map((e) => {
        if (e.id !== edgeId) return e;
        const updated: PipelineEdge = { ...e };
        if (updates.label !== undefined) updated.label = updates.label;
        if (updates.animated !== undefined) updated.animated = updates.animated;
        if (updates.stroke !== undefined)
          updated.style = { ...e.style, stroke: updates.stroke };
        return updated;
      }),
    );
  }

  function onDeleteEdge(edgeId: string) {
    setEdges((eds) => eds.filter((e) => e.id !== edgeId));
    dispatch({ type: "SET_SELECTED_EDGE", payload: null });
  }

  function handleRun() {
    startRun(nodes, edges, setNodes);
  }

  function handleExport() {
    downloadPipeline(state.pipelineName, nodes, edges);
  }

  function handleImport(json: string) {
    const data = parsePipeline(json);
    if (!data) return;
    setNodes(data.nodes);
    setEdges(data.edges);
    dispatch({ type: "SET_NAME", payload: data.name });
    dispatch({ type: "SET_SELECTED_NODE", payload: null });
    dispatch({ type: "SET_SELECTED_EDGE", payload: null });
  }

  function handleClear() {
    cancelRun();
    setNodes([]);
    setEdges([]);
    dispatch({ type: "SET_SELECTED_NODE", payload: null });
    dispatch({ type: "SET_SELECTED_EDGE", payload: null });
    dispatch({ type: "SET_RUNNING", payload: false });
  }

  const selectedNode = nodes.find((n) => n.id === state.selectedNodeId) ?? null;
  const selectedEdge = edges.find((e) => e.id === state.selectedEdgeId) ?? null;

  const handleNodesChange: OnNodesChange<PipelineNode> = useCallback(
    (changes) => onNodesChange(changes),
    [onNodesChange],
  );

  const handleEdgesChange: OnEdgesChange<PipelineEdge> = useCallback(
    (changes) => onEdgesChange(changes),
    [onEdgesChange],
  );

  return (
    <div className="flex flex-col h-full">
      <PipelineToolbar
        pipelineName={state.pipelineName}
        isRunning={state.isRunning}
        onNameChange={(name) => dispatch({ type: "SET_NAME", payload: name })}
        onExport={handleExport}
        onImport={handleImport}
        onRun={handleRun}
        onClear={handleClear}
      />

      <div className="flex flex-1 overflow-hidden">
        <NodePalette />

        <div className="flex-1" onDragOver={onDragOver} onDrop={onDrop}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            onNodesChange={handleNodesChange}
            onEdgesChange={handleEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onEdgeClick={onEdgeClick}
            onPaneClick={onPaneClick}
            deleteKeyCode="Delete"
            fitView
            fitViewOptions={{ padding: 0.15 }}
          >
            <Background variant={BackgroundVariant.Dots} color="#e2e8f0" />
            <Controls />
            <MiniMap nodeStrokeWidth={3} zoomable pannable />
          </ReactFlow>
        </div>

        <ConfigPanel
          node={selectedNode}
          edge={selectedEdge}
          onUpdateLabel={onUpdateLabel}
          onUpdateDescription={onUpdateDescription}
          onUpdateConfig={onUpdateConfig}
          onUpdateEdge={onUpdateEdge}
          onDeleteNode={onDeleteNode}
          onDeleteEdge={onDeleteEdge}
        />
      </div>
    </div>
  );
}
