"use client";
import type { NodeProps } from "@xyflow/react";
import type { PipelineNode } from "../../types/pipeline";
import { BaseNode } from "./BaseNode";

export function ApprovalNode(props: NodeProps<PipelineNode>) {
  return <BaseNode {...props} />;
}
