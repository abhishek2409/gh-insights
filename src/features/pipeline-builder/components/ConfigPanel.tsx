"use client";
import { FiMinus, FiTrash2 } from "react-icons/fi";
import { NODE_DEFINITIONS } from "../constants/nodeDefinitions";
import type {
  PipelineNode,
  PipelineEdge,
  NodeConfig,
  TriggerConfig,
  BuildConfig,
  TestConfig,
  LintConfig,
  DeployConfig,
  NotifyConfig,
  ConditionConfig,
  ApprovalConfig,
} from "../types/pipeline";
import { TriggerConfig as TriggerConfigForm } from "./config/TriggerConfig";
import { BuildConfig as BuildConfigForm } from "./config/BuildConfig";
import { TestConfig as TestConfigForm } from "./config/TestConfig";
import { LintConfig as LintConfigForm } from "./config/LintConfig";
import { DeployConfig as DeployConfigForm } from "./config/DeployConfig";
import { NotifyConfig as NotifyConfigForm } from "./config/NotifyConfig";
import { ConditionConfig as ConditionConfigForm } from "./config/ConditionConfig";
import { ApprovalConfig as ApprovalConfigForm } from "./config/ApprovalConfig";

export interface EdgeUpdates {
  label?: string;
  animated?: boolean;
  stroke?: string;
}

interface Props {
  node: PipelineNode | null;
  edge: PipelineEdge | null;
  onUpdateLabel: (nodeId: string, label: string) => void;
  onUpdateDescription: (nodeId: string, description: string) => void;
  onUpdateConfig: (nodeId: string, config: NodeConfig) => void;
  onUpdateEdge: (edgeId: string, updates: EdgeUpdates) => void;
  onDeleteNode: (nodeId: string) => void;
  onDeleteEdge: (edgeId: string) => void;
}

const PANEL = "w-70 shrink-0 border-l border-gray-200 bg-white flex flex-col overflow-y-auto";
const FIELD = "flex flex-col gap-1";
const LABEL_CLS = "text-[11px] font-medium text-gray-500";
const INPUT =
  "w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400";
const DELETE_BTN =
  "flex items-center justify-center gap-1.5 w-full rounded px-3 py-1.5 text-xs font-medium border border-red-200 text-red-500 hover:bg-red-50 transition-colors";

export function ConfigPanel({
  node,
  edge,
  onUpdateLabel,
  onUpdateDescription,
  onUpdateConfig,
  onUpdateEdge,
  onDeleteNode,
  onDeleteEdge,
}: Props) {
  // ── Empty state ──────────────────────────────────────────────────────────────
  if (!node && !edge) {
    return (
      <aside className={PANEL + " items-center justify-center"}>
        <p className="text-xs text-gray-400 text-center px-6">
          Select a node or edge to configure it
        </p>
      </aside>
    );
  }

  // ── Edge panel ───────────────────────────────────────────────────────────────
  if (edge) {
    const currentLabel = typeof edge.label === "string" ? edge.label : "";
    const currentStroke = (edge.style?.stroke as string | undefined) ?? "#b1b1b7";

    return (
      <aside className={PANEL}>
        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
          <FiMinus size={14} className="text-gray-500" />
          <span className="text-xs font-semibold text-gray-700">Edge</span>
        </div>

        <div className="flex flex-col gap-4 p-4 flex-1">
          <div className={FIELD}>
            <label className={LABEL_CLS}>Label</label>
            <input
              type="text"
              className={INPUT}
              value={currentLabel}
              placeholder="e.g. on success"
              onChange={(e) => onUpdateEdge(edge.id, { label: e.target.value })}
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="rounded border-gray-300 text-blue-500 focus:ring-blue-400"
              checked={edge.animated ?? false}
              onChange={(e) => onUpdateEdge(edge.id, { animated: e.target.checked })}
            />
            <span className="text-xs text-gray-700">Animated</span>
          </label>

          <div className={FIELD}>
            <label className={LABEL_CLS}>Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                className="h-7 w-10 cursor-pointer rounded border border-gray-200 p-0.5"
                value={currentStroke}
                onChange={(e) => onUpdateEdge(edge.id, { stroke: e.target.value })}
              />
              <span className="text-xs text-gray-500 font-mono">{currentStroke}</span>
              <button
                onClick={() => onUpdateEdge(edge.id, { stroke: "#b1b1b7" })}
                className="ml-auto text-[11px] text-gray-400 hover:text-gray-600 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Delete */}
        <div className="p-4 border-t border-gray-100">
          <button onClick={() => onDeleteEdge(edge.id)} className={DELETE_BTN}>
            <FiTrash2 size={12} />
            Delete Edge
          </button>
        </div>
      </aside>
    );
  }

  // ── Node panel ───────────────────────────────────────────────────────────────
  const { data } = node!;
  const def = NODE_DEFINITIONS[data.nodeType];
  const Icon = def.icon;

  function renderForm() {
    const onChange = (config: NodeConfig) => onUpdateConfig(node!.id, config);
    switch (data.nodeType) {
      case "trigger":
        return <TriggerConfigForm config={data.config as TriggerConfig} onChange={onChange} />;
      case "build":
        return <BuildConfigForm config={data.config as BuildConfig} onChange={onChange} />;
      case "test":
        return <TestConfigForm config={data.config as TestConfig} onChange={onChange} />;
      case "lint":
        return <LintConfigForm config={data.config as LintConfig} onChange={onChange} />;
      case "deploy":
        return <DeployConfigForm config={data.config as DeployConfig} onChange={onChange} />;
      case "notify":
        return <NotifyConfigForm config={data.config as NotifyConfig} onChange={onChange} />;
      case "condition":
        return <ConditionConfigForm config={data.config as ConditionConfig} onChange={onChange} />;
      case "approval":
        return <ApprovalConfigForm config={data.config as ApprovalConfig} onChange={onChange} />;
    }
  }

  return (
    <aside className={PANEL}>
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
        <div
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded"
          style={{ backgroundColor: def.color }}
        >
          <Icon size={12} color="white" />
        </div>
        <span className="text-xs font-semibold text-gray-700">{def.label}</span>
      </div>

      <div className="flex flex-col gap-4 p-4 flex-1">
        <div className={FIELD}>
          <label className={LABEL_CLS}>Label</label>
          <input
            type="text"
            className={INPUT}
            value={data.label}
            onChange={(e) => onUpdateLabel(node!.id, e.target.value)}
          />
        </div>

        <div className={FIELD}>
          <label className={LABEL_CLS}>Description</label>
          <textarea
            rows={2}
            className={INPUT + " resize-none"}
            placeholder="Optional note shown on the node…"
            value={data.description ?? ""}
            onChange={(e) => onUpdateDescription(node!.id, e.target.value)}
          />
        </div>

        <div className="border-t border-gray-100" />

        {renderForm()}
      </div>

      {/* Delete */}
      <div className="p-4 border-t border-gray-100">
        <button onClick={() => onDeleteNode(node!.id)} className={DELETE_BTN}>
          <FiTrash2 size={12} />
          Delete Node
        </button>
      </div>
    </aside>
  );
}
