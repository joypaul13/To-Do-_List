const express = require("express");
const connectDB = require("./Config/db");
const todoRoutes = require("./routes/todoRoutes");
const cors = require("cors");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
