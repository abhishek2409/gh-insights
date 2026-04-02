import { NODE_DEFINITIONS } from "../constants/nodeDefinitions";
import { PipelineNode, PipelineNodeType } from "../types/pipeline";

export function makeNode(
  id: string,
  type: PipelineNodeType,
  label: string,
  description: string,
  x: number,
  y: number,
): PipelineNode {
  return {
    id,
    type,
    position: { x, y },
    data: {
      label,
      description,
      nodeType: type,
      config: NODE_DEFINITIONS[type].defaultConfig,
      runStatus: "idle",
    },
  };
}
