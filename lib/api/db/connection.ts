import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

import * as schema from "./schema";

// Create a connection pool
const pool = mysql.createPool({
  host:
    process.env.DB_HOST ||
    "9e24-2409-40f4-2086-e46e-e5d0-e4e1-ed1c-6e74.ngrok-free.app",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "taxi_booking",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export { pool };

// Create the drizzle instance
export const db = drizzle(pool, {
  schema,
  mode: "default",
});

export type Database = typeof db;
export default db;
