"use client";
import type { ConditionConfig } from "../../types/pipeline";

interface Props {
  config: ConditionConfig;
  onChange: (config: ConditionConfig) => void;
}

export function ConditionConfig({ config, onChange }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Expression</label>
        <textarea
          rows={3}
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 font-mono resize-none focus:outline-none focus:ring-1 focus:ring-blue-400"
          placeholder="e.g. ${{ success() }}"
          value={config.expression}
          onChange={(e) => onChange({ ...config, expression: e.target.value })}
        />
        <p className="text-[10px] text-gray-400">
          Connects <span className="font-medium text-green-600">success</span> and{" "}
          <span className="font-medium text-red-500">failure</span> handles to downstream nodes.
        </p>
      </div>
    </div>
  );
}
