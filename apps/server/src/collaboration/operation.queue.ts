export type Operation = {
  opId: string;
  clientId: string;
  baseVersion: number;
  timestamp: number;
  change: string;
};

const operationQueue: Operation[] = [];

export function enqueueOperation(op: Operation) {
  operationQueue.push(op);
}

export function drainOperations(): Operation[] {
  const ops = [...operationQueue];
  operationQueue.length = 0;

  // Deterministic ordering
  return ops.sort((a, b) => {
    if (a.timestamp === b.timestamp) {
      return a.clientId.localeCompare(b.clientId);
    }
    return a.timestamp - b.timestamp;
  });
}
