"use client";
import type { TestConfig } from "../../types/pipeline";

interface Props {
  config: TestConfig;
  onChange: (config: TestConfig) => void;
}

export function TestConfig({ config, onChange }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Command</label>
        <input
          type="text"
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          placeholder="npm test"
          value={config.command}
          onChange={(e) => onChange({ ...config, command: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">
          Coverage threshold (%)
        </label>
        <input
          type="number"
          min={0}
          max={100}
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          value={config.coverageThreshold}
          onChange={(e) =>
            onChange({ ...config, coverageThreshold: Number(e.target.value) })
          }
        />
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          className="rounded border-gray-300 text-blue-500 focus:ring-blue-400"
          checked={config.failOnError}
          onChange={(e) => onChange({ ...config, failOnError: e.target.checked })}
        />
        <span className="text-xs text-gray-700">Fail on error</span>
      </label>
    </div>
  );
}
