import { Operation } from "./operation.queue";

export type DocumentState = {
  content: string;
  version: number;
};

export function resolveConflicts(
  currentState: DocumentState,
  operations: Operation[]
): DocumentState {
  let { content, version } = currentState;

  for (const op of operations) {
    // Only apply operation if it matches current version
    if (op.baseVersion === version) {
      content += op.change;
      version++;
    }
  }

  return { content, version };
}
