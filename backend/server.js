const express = require("express");
const http = require("http");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const connectRedis = require("./config/redis");
const feedRoutes = require("./routes/feedRoutes");
const setupSocket = require("./socket/socket");

const app = express();
const server = http.createServer(app);

const io = setupSocket(server);

app.use(cors());
app.use(express.json());

connectDB();
connectRedis();

app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use("/feed", feedRoutes);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});