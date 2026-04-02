"use client";
import { useState } from "react";
import type { DeployConfig } from "../../types/pipeline";

interface Props {
  config: DeployConfig;
  onChange: (config: DeployConfig) => void;
}

export function DeployConfig({ config, onChange }: Props) {
  const [newKey, setNewKey] = useState("");
  const [newVal, setNewVal] = useState("");

  function addEnvVar() {
    if (!newKey.trim()) return;
    onChange({ ...config, envVars: { ...config.envVars, [newKey.trim()]: newVal } });
    setNewKey("");
    setNewVal("");
  }

  function removeEnvVar(key: string) {
    const next = { ...config.envVars };
    delete next[key];
    onChange({ ...config, envVars: next });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Target</label>
        <select
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          value={config.target}
          onChange={(e) =>
            onChange({ ...config, target: e.target.value as DeployConfig["target"] })
          }
        >
          <option value="staging">staging</option>
          <option value="production">production</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Provider</label>
        <input
          type="text"
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          placeholder="vercel"
          value={config.provider}
          onChange={(e) => onChange({ ...config, provider: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Env vars</label>
        {Object.entries(config.envVars).map(([k, v]) => (
          <div key={k} className="flex items-center gap-1 text-xs">
            <span className="flex-1 truncate font-mono text-gray-600">
              {k}={v}
            </span>
            <button
              onClick={() => removeEnvVar(k)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              ×
            </button>
          </div>
        ))}
        <div className="flex gap-1 mt-1">
          <input
            type="text"
            className="flex-1 min-w-0 rounded border border-gray-200 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
            placeholder="KEY"
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
          />
          <input
            type="text"
            className="flex-1 min-w-0 rounded border border-gray-200 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
            placeholder="value"
            value={newVal}
            onChange={(e) => setNewVal(e.target.value)}
          />
          <button
            onClick={addEnvVar}
            className="rounded bg-gray-100 px-2 py-1 text-xs hover:bg-gray-200 transition-colors"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
