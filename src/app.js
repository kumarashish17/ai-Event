const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorMiddleware");
const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use(errorHandler);
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/submissions", submissionRoutes);
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

module.exports = app;