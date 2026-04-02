"use client";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { PipelineNode, PipelineNodeData } from "../../types/pipeline";
import { NODE_DEFINITIONS } from "../../constants/nodeDefinitions";

const ringClass: Record<PipelineNodeData["runStatus"], string> = {
  idle: "",
  running: "ring-2 ring-yellow-400 animate-pulse",
  success: "ring-2 ring-green-400",
  error: "ring-2 ring-red-500",
};

interface BaseNodeProps extends NodeProps<PipelineNode> {
  sourceOnly?: boolean;
  twoSourceHandles?: boolean;
}

export function BaseNode({
  data,
  selected,
  sourceOnly = false,
  twoSourceHandles = false,
}: BaseNodeProps) {
  const def = NODE_DEFINITIONS[data.nodeType];
  const Icon = def.icon;

  return (
    <div
      className={[
        "rounded-lg bg-white shadow-md min-w-40 border border-gray-200",
        ringClass[data.runStatus],
        selected ? "outline outline-blue-400 outline-offset-1" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {!sourceOnly && <Handle type="target" position={Position.Left} />}

      {/* Colored header */}
      <div
        className="flex items-center gap-2 px-3 py-2 rounded-t-lg"
        style={{ backgroundColor: def.color }}
      >
        <Icon size={13} color="white" />
        <span className="text-white text-xs font-semibold truncate">
          {data.label}
        </span>
      </div>

      {/* Subtitle */}
      <div className="px-3 pt-1.5 text-[11px] text-gray-400">{def.label}</div>

      {/* Description */}
      {data.description && (
        <div className="px-3 pb-1.5 text-[10px] text-gray-400 italic leading-snug">
          {data.description}
        </div>
      )}
      {!data.description && <div className="pb-1" />}

      {twoSourceHandles ? (
        <>
          <Handle
            type="source"
            position={Position.Right}
            id="success"
            style={{ top: "35%" }}
          />
          <Handle
            type="source"
            position={Position.Right}
            id="failure"
            style={{ top: "65%" }}
          />
        </>
      ) : (
        <Handle type="source" position={Position.Right} />
      )}
    </div>
  );
}
