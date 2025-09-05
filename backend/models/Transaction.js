const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  message: { type: String, required: true },
  amount: { type: Number, required: true },
  ref: { type: String, required: true },
  date: { type: String, required: true },
});

module.exports = mongoose.model("Transaction", transactionSchema);
