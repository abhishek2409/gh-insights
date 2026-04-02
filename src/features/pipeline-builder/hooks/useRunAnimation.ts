import { useRef, useCallback } from "react";
import type { Edge } from "@xyflow/react";
import type {
  PipelineNodeData,
  PipelineAction,
  PipelineNode,
} from "../types/pipeline";
import { topologicalSort } from "../utils/topologicalSort";

type SetNodes = React.Dispatch<React.SetStateAction<PipelineNode[]>>;

export function useRunAnimation(dispatch: React.Dispatch<PipelineAction>) {
  const timeoutIds = useRef<ReturnType<typeof setTimeout>[]>([]);

  const cancelRun = useCallback(() => {
    timeoutIds.current.forEach(clearTimeout);
    timeoutIds.current = [];
  }, []);

  const startRun = useCallback(
    (nodes: PipelineNode[], edges: Edge[], setNodes: SetNodes) => {
      cancelRun();
      dispatch({ type: "SET_RUNNING", payload: true });

      // Reset all to idle first
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          data: {
            ...n.data,
            runStatus: "idle" as PipelineNodeData["runStatus"],
          },
        })),
      );

      const layers = topologicalSort(nodes, edges);
      let delay = 0;

      for (const layer of layers) {
        const runAt = delay;
        const successAt = delay + 300;

        timeoutIds.current.push(
          setTimeout(() => {
            setNodes((nds) =>
              nds.map((n) =>
                layer.includes(n.id)
                  ? { ...n, data: { ...n.data, runStatus: "running" as const } }
                  : n,
              ),
            );
          }, runAt),
        );

        timeoutIds.current.push(
          setTimeout(() => {
            setNodes((nds) =>
              nds.map((n) =>
                layer.includes(n.id)
                  ? { ...n, data: { ...n.data, runStatus: "success" as const } }
                  : n,
              ),
            );
          }, successAt),
        );

        delay += 600;
      }

      timeoutIds.current.push(
        setTimeout(() => {
          dispatch({ type: "SET_RUNNING", payload: false });
          timeoutIds.current = [];
        }, delay + 200),
      );
    },
    [cancelRun, dispatch],
  );

  return { startRun, cancelRun };
}
