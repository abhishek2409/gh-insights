"use client";
import { NODE_DEFINITIONS } from "../constants/nodeDefinitions";
import type { PipelineNodeType } from "../types/pipeline";

const NODE_TYPES: PipelineNodeType[] = [
  "trigger",
  "build",
  "test",
  "lint",
  "deploy",
  "notify",
  "condition",
  "approval",
];

export function NodePalette() {
  return (
    <aside className="w-55 shrink-0 border-r border-gray-200 bg-white flex flex-col">
      <div className="px-4 py-3 border-b border-gray-100">
        <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
          Nodes
        </h2>
      </div>
      <div className="flex flex-col gap-1.5 p-3 overflow-y-auto">
        {NODE_TYPES.map((type) => {
          const def = NODE_DEFINITIONS[type];
          const Icon = def.icon;
          return (
            <div
              key={type}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("application/pipeline-node-type", type);
                e.dataTransfer.effectAllowed = "move";
              }}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 cursor-grab active:cursor-grabbing border border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm transition-all select-none"
            >
              <div
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded"
                style={{ backgroundColor: def.color }}
              >
                <Icon size={12} color="white" />
              </div>
              <span className="text-xs text-gray-700">{def.label}</span>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
