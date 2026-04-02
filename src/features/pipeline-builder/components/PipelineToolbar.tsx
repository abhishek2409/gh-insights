"use client";
import { useRef } from "react";
import { FiPlay, FiDownload, FiUpload, FiTrash2 } from "react-icons/fi";

interface Props {
  pipelineName: string;
  isRunning: boolean;
  onNameChange: (name: string) => void;
  onExport: () => void;
  onImport: (json: string) => void;
  onRun: () => void;
  onClear: () => void;
}

export function PipelineToolbar({
  pipelineName,
  isRunning,
  onNameChange,
  onExport,
  onImport,
  onRun,
  onClear,
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result;
      if (typeof text === "string") onImport(text);
    };
    reader.readAsText(file);
    // reset so the same file can be re-imported
    e.target.value = "";
  }

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-white border-b border-gray-200">
      <input
        type="text"
        value={pipelineName}
        onChange={(e) => onNameChange(e.target.value)}
        placeholder="Pipeline name…"
        className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-700 w-40 focus:outline-none focus:ring-1 focus:ring-blue-400"
      />

      <div className="flex items-center gap-1 ml-auto">
        <button
          onClick={onRun}
          disabled={isRunning}
          className="flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <FiPlay size={11} />
          {isRunning ? "Running…" : "Run"}
        </button>

        <button
          onClick={onExport}
          className="flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <FiDownload size={11} />
          Export
        </button>

        <button
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <FiUpload size={11} />
          Import
        </button>

        <button
          onClick={onClear}
          className="flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium border border-gray-200 text-gray-500 hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-colors"
        >
          <FiTrash2 size={11} />
          Clear
        </button>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept=".json"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
