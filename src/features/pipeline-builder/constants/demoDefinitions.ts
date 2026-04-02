import { PipelineEdge, PipelineNode, PipelineState } from "../types/pipeline";
import { makeNode } from "../utils/makeNode";

export const DEMO_NODES: PipelineNode[] = [
  makeNode("t1", "trigger", "On Push", "Triggers on push to main", 50, 200),
  makeNode("b1", "build", "Build", "npm run build", 300, 60),
  makeNode("l1", "lint", "Lint", "ESLint + Prettier checks", 300, 200),
  makeNode(
    "ts1",
    "test",
    "Unit Tests",
    "Jest — 80% coverage required",
    300,
    340,
  ),
  makeNode(
    "c1",
    "condition",
    "All Checks Pass?",
    "Routes on success or failure",
    560,
    200,
  ),
  makeNode(
    "d1",
    "deploy",
    "Deploy Staging",
    "Vercel staging environment",
    800,
    80,
  ),
  makeNode(
    "n1",
    "notify",
    "Notify Failure",
    "Slack #builds — on failure",
    800,
    340,
  ),
  makeNode(
    "a1",
    "approval",
    "Approve Release",
    "Requires 1 team lead approval",
    1060,
    80,
  ),
];

export const DEMO_EDGES: PipelineEdge[] = [
  { id: "e1", source: "t1", target: "b1", type: "labeled", label: "on push" },
  { id: "e2", source: "t1", target: "l1", type: "labeled", label: "on push" },
  { id: "e3", source: "t1", target: "ts1", type: "labeled", label: "on push" },
  { id: "e4", source: "b1", target: "c1", type: "labeled" },
  { id: "e5", source: "l1", target: "c1", type: "labeled" },
  { id: "e6", source: "ts1", target: "c1", type: "labeled" },
  {
    id: "e7",
    source: "c1",
    sourceHandle: "success",
    target: "d1",
    type: "labeled",
    label: "tests pass",
    style: { stroke: "#16a34a" },
  },
  {
    id: "e8",
    source: "c1",
    sourceHandle: "failure",
    target: "n1",
    type: "labeled",
    label: "tests fail",
    style: { stroke: "#dc2626" },
  },
  {
    id: "e9",
    source: "d1",
    target: "a1",
    type: "labeled",
    label: "deployed",
    animated: true,
  },
];

export const initialState: PipelineState = {
  pipelineName: "CI/CD Release Pipeline",
  selectedNodeId: null,
  selectedEdgeId: null,
  isRunning: false,
};
