import { createContext } from "react";
import { PipelineAction, PipelineState } from "../types/pipeline";

interface PipelineContextValue {
  state: PipelineState;
  dispatch: React.Dispatch<PipelineAction>;
}

export const PipelineContext = createContext<PipelineContextValue | null>(null);

export function PipelineProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: PipelineContextValue;
}) {
  return (
    <PipelineContext.Provider value={value}>
      {children}
    </PipelineContext.Provider>
  );
}
