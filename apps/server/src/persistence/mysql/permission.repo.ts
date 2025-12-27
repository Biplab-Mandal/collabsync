import { mysqlPool } from "./mysql.client";

export type Role = "OWNER" | "EDITOR" | "VIEWER";

export async function getUserRole(
  documentId: string,
  userId: number
): Promise<Role | null> {
  const [rows]: any = await mysqlPool.query(
    "SELECT role FROM document_permissions WHERE document_id = ? AND user_id = ?",
    [documentId, userId]
  );
  return rows[0]?.role ?? null;
}

export async function grantPermission(
  documentId: string,
  userId: number,
  role: Role
) {
  // ensure document exists
  await mysqlPool.query(
    "INSERT IGNORE INTO documents (id) VALUES (?)",
    [documentId]
  );

  await mysqlPool.query(
    `INSERT INTO document_permissions (document_id, user_id, role)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE role = VALUES(role)`,
    [documentId, userId, role]
  );
}
