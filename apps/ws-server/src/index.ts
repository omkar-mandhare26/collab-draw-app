import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 3001 });

wss.on("connection", socket => {
    socket.send("Connected")
});

console.log("WS Server running on PORT 3001");
