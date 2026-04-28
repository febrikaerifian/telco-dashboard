import { WebSocketServer } from "ws";
import { runAllQueries } from "../services/dataService.js";

export const initWebSocket = (server) => {
  const wss = new WebSocketServer({ server });

  wss.on("connection", (ws) => {
    console.log("✅ Client connected");

    ws.filter = {};

    // 🔥 HANDLE FILTER (REAL-TIME)
    ws.on("message", async (msg) => {
      try {
        ws.filter = JSON.parse(msg);
        console.log("📥 FILTER RECEIVED:", ws.filter);

        // 🔥 langsung kirim data (tidak tunggu interval)
        const data = await runAllQueries(ws.filter);
        ws.send(JSON.stringify(data));

      } catch (err) {
        console.error("❌ MESSAGE ERROR:", err.message);
      }
    });

    ws.on("close", () => {
      console.log("❌ Client disconnected");
    });
  });

  // 🔥 INTERVAL SAFE LOOP
  setInterval(async () => {
    for (const client of wss.clients) {

      // ❗ skip jika bukan OPEN
      if (client.readyState !== 1) continue;

      try {
        console.log("⏱ RUN QUERY WITH FILTER:", client.filter);

        const data = await runAllQueries(client.filter);

        client.send(JSON.stringify(data));

      } catch (err) {
        console.error("❌ WS QUERY ERROR:", err.message);
      }
    }
  }, 5000);
};