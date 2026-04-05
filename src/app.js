const express = require("express");
const cors = require("cors");
require("dotenv").config();

// const authRoutes = require("./routes/auth");
// const doctorsRoutes = require("./routes/doctors");

const app = express();
app.use(cors());
app.use(express.json());

// app.use("/auth", authRoutes);
// app.use("/doctors", doctorsRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});
