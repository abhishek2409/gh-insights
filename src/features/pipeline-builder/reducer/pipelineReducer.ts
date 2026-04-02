import { PipelineAction, PipelineState } from "../types/pipeline";

export function reducer(
  state: PipelineState,
  action: PipelineAction,
): PipelineState {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, pipelineName: action.payload };
    case "SET_SELECTED_NODE":
      return { ...state, selectedNodeId: action.payload, selectedEdgeId: null };
    case "SET_SELECTED_EDGE":
      return { ...state, selectedEdgeId: action.payload, selectedNodeId: null };
    case "SET_RUNNING":
      return { ...state, isRunning: action.payload };
  }
}
