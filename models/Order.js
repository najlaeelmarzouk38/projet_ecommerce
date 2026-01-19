const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: String,
  products: [
    {
      productId: String,
      quantity: Number
    }
  ],
  total: Number,
  status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Order", orderSchema);
