export type Role = "OWNER" | "EDITOR" | "VIEWER";

export type DocumentPermission = {
  documentId: string;
  userId: number;
  role: Role;
};
