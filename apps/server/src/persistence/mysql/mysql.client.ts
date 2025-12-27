import mysql from "mysql2/promise";
import { env } from "../../config/env";

export const mysqlPool = mysql.createPool({
  host: env.mysqlHost,
  port: env.mysqlPort,
  user: env.mysqlUser,
  password: env.mysqlPassword,
  database: env.mysqlDatabase,
  connectionLimit: 10,
});
