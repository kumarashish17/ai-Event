const dotenv = require("dotenv");
const app = require("./src/app");
const connectDB = require("./src/config/db");
const http = require("http");
const { Server } = require("socket.io");

dotenv.config();

// DB connection
connectDB();

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

module.exports = io;

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});