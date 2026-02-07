// server.js
import { Server } from "socket.io";

// Create a new Socket.IO server listening on port 3000
const io = new Server({
  // optional: cors if you access from a different frontend
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Listen for 'message' event from the client
  socket.on("message", (msg) => {
    console.log("Client:", msg);

    // Reply back to the same client
    socket.broadcast.emit("Got your message 👍");
  });

  // Optional: handle disconnect
  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Start listening on port 3000
io.listen(3000);
console.log("Socket.IO server running on port 3000");
