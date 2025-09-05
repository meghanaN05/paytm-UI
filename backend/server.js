const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("./models/User");
const Transaction = require("./models/Transaction");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Middleware to verify token
const authMiddleware = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid Token" });
  }
};

// 🔹 Register Route
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check if already exists
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });

    res.json({ message: "User registered", user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// 🔹 Login Route
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ message: "Login successful", token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// 🔹 Transaction Routes
app.post("/api/transactions", authMiddleware, async (req, res) => {
  try {
    const txn = new Transaction({ ...req.body, userId: req.userId });
    await txn.save();
    res.status(201).json(txn);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/transactions", authMiddleware, async (req, res) => {
  try {
    const txns = await Transaction.find({ userId: req.userId }).sort({ _id: -1 });
    res.json(txns);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Connect DB & Start Server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(process.env.PORT || 5000, () =>
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
