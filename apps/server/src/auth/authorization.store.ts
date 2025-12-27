import { Role } from "./authorization.types";
import {
  getUserRole as repoGetUserRole,
  grantPermission as repoGrantPermission,
} from "../persistence/mysql/permission.repo";

/**
 * Grant permission to a user for a document
 * Backed by MySQL (persistent)
 */
export async function grantPermission(
  documentId: string,
  userId: number,
  role: Role
): Promise<void> {
  await repoGrantPermission(documentId, userId, role);
}

/**
 * Get user's role for a document
 * Backed by MySQL (persistent)
 */
export async function getUserRole(
  documentId: string,
  userId: number
): Promise<Role | null> {
  return await repoGetUserRole(documentId, userId);
}
