const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const taskRoutes = require("./routes/taskRoutes");
app.use("/api", taskRoutes);

app.listen(3000, () => {
  console.log("Server running");
});