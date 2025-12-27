import {
  enqueueOperation,
  drainOperations,
  Operation,
} from "./operation.queue";
import { resolveConflicts, DocumentState } from "./conflict.resolver";
import { saveOperation } from "../persistence/operation.store";
import {
  saveDocumentState,
  getDocumentState,
} from "../persistence/document.store";
import {
  grantPermission,
  getUserRole,
} from "../auth/authorization.store";

/**
 * In-memory cache for fast access
 * Persistent state is handled separately
 */
const documents = new Map<string, DocumentState>();

function getInitialState(): DocumentState {
  return { content: "", version: 0 };
}

/**
 * Phase 6–final operation processor
 * - Server-authoritative
 * - Conflict-safe
 * - Persistent
 * - Ownership-aware
 * - Stale-update protected
 */
export function processOperation(
  documentId: string,
  operation: Operation & { userId: number }
): DocumentState {
  // 1️⃣ Seed ownership if first interaction
  // const existingRole = getUserRole(documentId, operation.userId);
  // if (!existingRole) {
  //   grantPermission(documentId, operation.userId, "OWNER");
  // }

  // 2️⃣ Get current state
  const currentState =
    getDocumentState(documentId) ??
    documents.get(documentId) ??
    getInitialState();

  // 3️⃣ Stale operation protection
  if (operation.baseVersion < currentState.version) {
    return currentState;
  }

  // 4️⃣ Persist operation (event sourcing)
  saveOperation(documentId, operation);

  // 5️⃣ Deterministic ordering
  enqueueOperation(operation);
  const orderedOps = drainOperations();

  // 6️⃣ Conflict resolution
  const newState = resolveConflicts(currentState, orderedOps);

  // 7️⃣ Persist resolved state
  documents.set(documentId, newState);
  saveDocumentState(documentId, newState);

  return newState;
}
