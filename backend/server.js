import dotenv from "dotenv";
dotenv.config(); // 👈 HARUS PALING ATAS

import express from "express";
import cors from "cors";
import { initWebSocket } from "./websocket/wsServer.js";
import { pool } from "./config/db.js";

const app = express();
app.use(cors());

/* DEBUG ENV */
console.log("ENV CHECK:", {
  user: process.env.DB_USER,
  pass: process.env.DB_PASS
});

/* ROOT */
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

/* API CLUSTER */
app.get("/api/clusters", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT DISTINCT "cluster"
      FROM "sitelist".celllist_4g_master
      ORDER BY "cluster"
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("CLUSTER ERROR:", err);
    res.status(500).send("Error fetching clusters");
  }
});

/* START SERVER */
const server = app.listen(3001, () => {
  console.log("Server running on 3001");
});

/* WEBSOCKET */
initWebSocket(server);

/* TEST DB */
console.log("TEST DB CONNECTION...");
pool.query("SELECT 1")
  .then(() => console.log("DB CONNECTED ✅"))
  .catch(err => console.error("DB FAILED ❌", err));

console.log("DB PASS TYPE:", typeof process.env.DB_PASS);
console.log("DB PASS VALUE:", process.env.DB_PASS);