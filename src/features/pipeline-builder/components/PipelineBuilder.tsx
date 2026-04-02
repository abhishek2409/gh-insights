"use client";
import { ReactFlowProvider } from "@xyflow/react";
import { useReducer } from "react";
import "@xyflow/react/dist/style.css";

import { PipelineProvider } from "../provider/PipelineProvider";
import { PipelineCanvas } from "./PipelineCanvas";
import { reducer } from "../reducer";
import { initialState } from "../constants/demoDefinitions";

export function PipelineBuilder() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <PipelineProvider value={{ state, dispatch }}>
      <ReactFlowProvider>
        <PipelineCanvas />
      </ReactFlowProvider>
    </PipelineProvider>
  );
}
