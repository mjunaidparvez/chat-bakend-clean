const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Route test
app.get("/", (req, res) => {
  res.send("Live Chat Backend Running 🚀");
});

// Chat logic
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("message", (msg) => {
    console.log("User:", msg);
    io.to("admin").emit("userMessage", { id: socket.id, msg });
  });

  socket.on("adminMessage", ({ userId, msg }) => {
    io.to(userId).emit("message", msg);
  });

  socket.on("adminLogin", () => {
    socket.join("admin");
    console.log("Admin joined");
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on ${PORT}`));
