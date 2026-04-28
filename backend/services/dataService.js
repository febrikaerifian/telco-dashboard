import { pool } from "../config/db.js";
import { queryRegistry } from "../queries/index.js";

export const runQuery = async (key, filter = {}) => {
  if (!queryRegistry[key]) throw new Error("Query not found");

  const { text, values } = queryRegistry[key](filter);

  // ✅ DEBUG DI SINI (VALID SCOPE)
  console.log("=================================");
  console.log("QUERY KEY:", key);
  console.log("QUERY TEXT:\n", text);
  console.log("VALUES:", values);

  const result = await pool.query(text, values);
  return result.rows;
};

export const runAllQueries = async (filter = {}) => {
  const result = {};

  for (const key of Object.keys(queryRegistry)) {
    result[key] = await runQuery(key, filter);
  }

  return result;
};