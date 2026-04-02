import type { PipelineExport, PipelineNode, PipelineEdge } from "../types/pipeline";

export function serializePipeline(
  name: string,
  nodes: PipelineNode[],
  edges: PipelineEdge[]
): PipelineExport {
  return { version: "1", name, nodes, edges };
}

export function downloadPipeline(
  name: string,
  nodes: PipelineNode[],
  edges: PipelineEdge[]
): void {
  const data = serializePipeline(name, nodes, edges);
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name.replace(/\s+/g, "-").toLowerCase() || "pipeline"}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parsePipeline(json: string): PipelineExport | null {
  try {
    const data = JSON.parse(json) as unknown;
    if (typeof data !== "object" || data === null) return null;
    const obj = data as Record<string, unknown>;
    if (obj.version !== "1") return null;
    return obj as unknown as PipelineExport;
  } catch {
    return null;
  }
}
