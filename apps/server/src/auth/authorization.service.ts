import { getUserRole } from "./authorization.store";
import { Role } from "./authorization.types";

export function canView(role: Role | null): boolean {
  return role === "OWNER" || role === "EDITOR" || role === "VIEWER";
}

export function canEdit(role: Role | null): boolean {
  return role === "OWNER" || role === "EDITOR";
}

export function canManage(role: Role | null): boolean {
  return role === "OWNER";
}
