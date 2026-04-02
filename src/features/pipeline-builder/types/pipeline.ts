import type { Node, Edge } from "@xyflow/react";

export type PipelineNodeType =
  | "trigger"
  | "build"
  | "test"
  | "lint"
  | "deploy"
  | "notify"
  | "condition"
  | "approval";

export type RunStatus = "idle" | "running" | "success" | "error";

// --- Per-node config types ---

export interface TriggerConfig {
  event: "push" | "pull_request" | "release" | "schedule";
  cron: string;
}

export interface BuildConfig {
  command: string;
  environment: "node" | "python" | "go";
}

export interface TestConfig {
  command: string;
  coverageThreshold: number;
  failOnError: boolean;
}

export interface LintConfig {
  linter: "eslint" | "prettier" | "stylelint";
  autoFix: boolean;
}

export interface DeployConfig {
  target: "staging" | "production";
  provider: string;
  envVars: Record<string, string>;
}

export interface NotifyConfig {
  channel: "slack" | "email";
  on: "success" | "failure" | "always";
}

export interface ConditionConfig {
  expression: string;
}

export interface ApprovalConfig {
  approvers: string[];
  timeoutMinutes: number;
}

export type NodeConfig =
  | TriggerConfig
  | BuildConfig
  | TestConfig
  | LintConfig
  | DeployConfig
  | NotifyConfig
  | ConditionConfig
  | ApprovalConfig;

// --- ReactFlow node data ---

export interface PipelineNodeData extends Record<string, unknown> {
  label: string;
  description?: string;
  nodeType: PipelineNodeType;
  config: NodeConfig;
  runStatus: RunStatus;
}

export type PipelineNode = Node<PipelineNodeData>;
export type PipelineEdge = Edge;

// --- App-level state ---

export interface PipelineState {
  pipelineName: string;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  isRunning: boolean;
}

export type PipelineAction =
  | { type: "SET_NAME"; payload: string }
  | { type: "SET_SELECTED_NODE"; payload: string | null }
  | { type: "SET_SELECTED_EDGE"; payload: string | null }
  | { type: "SET_RUNNING"; payload: boolean };

// --- Export/import format ---

export interface PipelineExport {
  version: "1";
  name: string;
  nodes: PipelineNode[];
  edges: PipelineEdge[];
}
