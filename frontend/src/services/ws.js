let socket = null;
let isOpen = false;
let reconnectTimeout = null;
let queue = [];

const WS_URL = "ws://localhost:3001";

export const connectWS = (onMessage) => {
  if (socket) return; // prevent double connect

  socket = new WebSocket(WS_URL);

  socket.onopen = () => {
    console.log("WS Connected");
    isOpen = true;

    // kirim queue
    queue.forEach((msg) => socket.send(msg));
    queue = [];
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    onMessage(data);
  };

  socket.onclose = () => {
    console.log("WS Disconnected");
    isOpen = false;
    socket = null;

    // 🔥 reconnect dengan delay (anti spam)
    if (!reconnectTimeout) {
      reconnectTimeout = setTimeout(() => {
        console.log("Reconnecting WS...");
        reconnectTimeout = null;
        connectWS(onMessage);
      }, 3000); // 3 detik
    }
  };

  socket.onerror = (err) => {
    console.error("WS Error:", err);
  };
};

// 🔥 SAFE SEND
export const sendFilter = (filter) => {
  const msg = JSON.stringify(filter);

  if (socket && isOpen) {
    socket.send(msg);
  } else {
    console.log("⏳ Queueing filter...");
    queue.push(msg);
  }
};