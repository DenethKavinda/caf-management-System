const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const menuRoutes = require("./Routes/menuRoutes");
const inquiryRoutes = require("./Routes/inquiryRoutes"); // ✅ Import inquiry routes

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/menu", menuRoutes);
app.use("/api/inquiries", inquiryRoutes); // ✅ Inquiry API

// MongoDB Atlas connection
mongoose
  .connect(
    "mongodb+srv://it23571402_db_user:OFFj8HggdPyCZ5xB@deneth2002.3sheoia.mongodb.net/smartCafe",
    { useNewUrlParser: true, useUnifiedTopology: true }
  )
  .then(() => {
    console.log("✅ DB Connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.log("❌ DB connection error:", err));
