require("dotenv").config();
const express = require("express");
const sequelize = require("./config/db");
const userRoutes = require("./routes/userRoute");

const app = express();

app.use(express.json());
app.use("/api/tasks", userRoutes);

const PORT = process.env.PORT 

sequelize.sync().then(() => {
  console.log("Database connected");

  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
  });
});