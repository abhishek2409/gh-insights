"use client";
import type { BuildConfig } from "../../types/pipeline";

interface Props {
  config: BuildConfig;
  onChange: (config: BuildConfig) => void;
}

export function BuildConfig({ config, onChange }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Command</label>
        <input
          type="text"
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          placeholder="npm run build"
          value={config.command}
          onChange={(e) => onChange({ ...config, command: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Environment</label>
        <select
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          value={config.environment}
          onChange={(e) =>
            onChange({ ...config, environment: e.target.value as BuildConfig["environment"] })
          }
        >
          <option value="node">node</option>
          <option value="python">python</option>
          <option value="go">go</option>
        </select>
      </div>
    </div>
  );
}
