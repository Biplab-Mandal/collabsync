import { OperationModel } from "./mongo/operation.model";
import { Operation } from "../collaboration/operation.queue";

export async function saveOperation(
  documentId: string,
  operation: Operation & { userId: number }
) {
  await OperationModel.create({
    documentId,
    userId: operation.userId,
    opId: operation.opId,
    baseVersion: operation.baseVersion,
    change: operation.change,
    timestamp: operation.timestamp,
  });
}
