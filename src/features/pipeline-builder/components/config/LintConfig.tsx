"use client";
import type { LintConfig } from "../../types/pipeline";

interface Props {
  config: LintConfig;
  onChange: (config: LintConfig) => void;
}

export function LintConfig({ config, onChange }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Linter</label>
        <select
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          value={config.linter}
          onChange={(e) =>
            onChange({ ...config, linter: e.target.value as LintConfig["linter"] })
          }
        >
          <option value="eslint">eslint</option>
          <option value="prettier">prettier</option>
          <option value="stylelint">stylelint</option>
        </select>
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          className="rounded border-gray-300 text-blue-500 focus:ring-blue-400"
          checked={config.autoFix}
          onChange={(e) => onChange({ ...config, autoFix: e.target.checked })}
        />
        <span className="text-xs text-gray-700">Auto-fix</span>
      </label>
    </div>
  );
}
