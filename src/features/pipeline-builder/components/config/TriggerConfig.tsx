"use client";
import type { TriggerConfig } from "../../types/pipeline";

interface Props {
  config: TriggerConfig;
  onChange: (config: TriggerConfig) => void;
}

export function TriggerConfig({ config, onChange }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Event</label>
        <select
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          value={config.event}
          onChange={(e) =>
            onChange({ ...config, event: e.target.value as TriggerConfig["event"] })
          }
        >
          <option value="push">push</option>
          <option value="pull_request">pull_request</option>
          <option value="release">release</option>
          <option value="schedule">schedule</option>
        </select>
      </div>

      {config.event === "schedule" && (
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-medium text-gray-500">Cron</label>
          <input
            type="text"
            className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
            placeholder="0 0 * * *"
            value={config.cron}
            onChange={(e) => onChange({ ...config, cron: e.target.value })}
          />
        </div>
      )}
    </div>
  );
}
