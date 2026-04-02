"use client";
import type { NotifyConfig } from "../../types/pipeline";

interface Props {
  config: NotifyConfig;
  onChange: (config: NotifyConfig) => void;
}

export function NotifyConfig({ config, onChange }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Channel</label>
        <select
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          value={config.channel}
          onChange={(e) =>
            onChange({ ...config, channel: e.target.value as NotifyConfig["channel"] })
          }
        >
          <option value="slack">slack</option>
          <option value="email">email</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Notify on</label>
        <select
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          value={config.on}
          onChange={(e) =>
            onChange({ ...config, on: e.target.value as NotifyConfig["on"] })
          }
        >
          <option value="success">success</option>
          <option value="failure">failure</option>
          <option value="always">always</option>
        </select>
      </div>
    </div>
  );
}
