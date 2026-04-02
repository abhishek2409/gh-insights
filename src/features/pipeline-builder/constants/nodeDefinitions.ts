import {
  FiZap,
  FiPackage,
  FiCheckCircle,
  FiSliders,
  FiUploadCloud,
  FiBell,
  FiGitBranch,
  FiShield,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import type { PipelineNodeType, NodeConfig } from "../types/pipeline";

export interface NodeDefinition {
  label: string;
  color: string;
  icon: IconType;
  defaultConfig: NodeConfig;
}

export const NODE_DEFINITIONS: Record<PipelineNodeType, NodeDefinition> = {
  trigger: {
    label: "Trigger",
    color: "#7c3aed",
    icon: FiZap,
    defaultConfig: { event: "push", cron: "" },
  },
  build: {
    label: "Build",
    color: "#2563eb",
    icon: FiPackage,
    defaultConfig: { command: "npm run build", environment: "node" },
  },
  test: {
    label: "Test",
    color: "#16a34a",
    icon: FiCheckCircle,
    defaultConfig: { command: "npm test", coverageThreshold: 80, failOnError: true },
  },
  lint: {
    label: "Lint",
    color: "#ca8a04",
    icon: FiSliders,
    defaultConfig: { linter: "eslint", autoFix: false },
  },
  deploy: {
    label: "Deploy",
    color: "#0891b2",
    icon: FiUploadCloud,
    defaultConfig: { target: "staging", provider: "vercel", envVars: {} },
  },
  notify: {
    label: "Notify",
    color: "#db2777",
    icon: FiBell,
    defaultConfig: { channel: "slack", on: "always" },
  },
  condition: {
    label: "Condition",
    color: "#9333ea",
    icon: FiGitBranch,
    defaultConfig: { expression: "" },
  },
  approval: {
    label: "Approval",
    color: "#b45309",
    icon: FiShield,
    defaultConfig: { approvers: [], timeoutMinutes: 60 },
  },
};
