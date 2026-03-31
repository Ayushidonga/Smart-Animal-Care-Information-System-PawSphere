const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: String,
  age: Number,
  address: String,
  state: String,
  mobile: String,
  email: String,

  username: String,
  usernameLength: Number,

  password: String,
  passwordLength: Number,

  gender: String
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);