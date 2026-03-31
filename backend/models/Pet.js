const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
  name: String,
  category: String,
  age: Number,
  price: Number,
  description: String,
  image: String
}, { timestamps: true });

module.exports = mongoose.model("Pet", petSchema);