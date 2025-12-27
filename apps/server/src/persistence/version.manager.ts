import { getOperations } from "./operation.store";
import { resolveConflicts } from "../collaboration/conflict.resolver";

export function rebuildDocument(documentId: string) {
  const operations = getOperations(documentId);
  return resolveConflicts({ content: "", version: 0 }, operations);
}
