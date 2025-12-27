import { mysqlPool } from "./mysql.client";

export async function findUserByEmail(email: string) {
  const [rows]: any = await mysqlPool.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
  return rows[0] || null;
}

export async function createUser(email: string, passwordHash: string) {
  const [res]: any = await mysqlPool.query(
    "INSERT INTO users (email, password_hash) VALUES (?, ?)",
    [email, passwordHash]
  );
  return res.insertId as number;
}

export async function findUserById(id: number) {
  const [rows]: any = await mysqlPool.query(
    "SELECT * FROM users WHERE id = ?",
    [id]
  );
  return rows[0] || null;
}
