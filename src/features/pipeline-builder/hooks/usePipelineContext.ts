import { useContext } from "react";
import { PipelineContext } from "../provider/PipelineProvider";

export function usePipelineContext() {
  const ctx = useContext(PipelineContext);
  if (!ctx)
    throw new Error("usePipelineContext must be used inside PipelineBuilder");
  return ctx;
}
