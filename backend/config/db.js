import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  host: "202.10.45.55",
  port: 55432,
  user: "postgres",
  password: "Alif190906*#",
  database: "postgres",
});