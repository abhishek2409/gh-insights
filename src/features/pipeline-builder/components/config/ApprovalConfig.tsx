"use client";
import { useState } from "react";
import type { ApprovalConfig } from "../../types/pipeline";

interface Props {
  config: ApprovalConfig;
  onChange: (config: ApprovalConfig) => void;
}

export function ApprovalConfig({ config, onChange }: Props) {
  const [newApprover, setNewApprover] = useState("");

  function addApprover() {
    const trimmed = newApprover.trim();
    if (!trimmed || config.approvers.includes(trimmed)) return;
    onChange({ ...config, approvers: [...config.approvers, trimmed] });
    setNewApprover("");
  }

  function removeApprover(name: string) {
    onChange({ ...config, approvers: config.approvers.filter((a) => a !== name) });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">Approvers</label>
        <div className="flex flex-wrap gap-1 min-h-6">
          {config.approvers.map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700"
            >
              {a}
              <button
                onClick={() => removeApprover(a)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-1 mt-1">
          <input
            type="text"
            className="flex-1 rounded border border-gray-200 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
            placeholder="username"
            value={newApprover}
            onChange={(e) => setNewApprover(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addApprover()}
          />
          <button
            onClick={addApprover}
            className="rounded bg-gray-100 px-2 py-1 text-xs hover:bg-gray-200 transition-colors"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-medium text-gray-500">
          Timeout (minutes)
        </label>
        <input
          type="number"
          min={1}
          className="w-full rounded border border-gray-200 px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
          value={config.timeoutMinutes}
          onChange={(e) =>
            onChange({ ...config, timeoutMinutes: Number(e.target.value) })
          }
        />
      </div>
    </div>
  );
}
