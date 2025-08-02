import { WebSocketServer } from "ws";
import http from "http";
import os from "os";
// Helper to get your local IP address
function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (const name in interfaces) {
        for (const net of interfaces[name]) {
            if (net.family === "IPv4" && !net.internal) {
                return net.address;
            }
        }
    }
    return "localhost";
}
const server = http.createServer();
const wss = new WebSocketServer({ server });
wss.on("connection", (ws) => {
    console.log("Client connected");
    ws.on("message", (message) => {
        console.log(`Received: ${message}`);
        // Broadcast to all clients
        wss.clients.forEach((client) => {
            if (client.readyState === 1) {
                // 1 === WebSocket.OPEN
                client.send(message.toString());
            }
        });
    });
    ws.on("close", () => {
        console.log("Client disconnected");
    });
});
// Listen on 0.0.0.0 so other devices can connect via LAN
const PORT = 8080;
server.listen(PORT, "0.0.0.0", () => {
    const ip = getLocalIP();
    console.log(`WebSocket server is running at ws://${ip}:${PORT}`);
});
//# sourceMappingURL=index.js.map