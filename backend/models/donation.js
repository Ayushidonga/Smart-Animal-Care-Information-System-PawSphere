const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  name:String,
  mobile:String,
  email:String,
  city:String,
  state:String,
  pincode:String,
  address:String,
  message:String,
  amount:Number,
  paymentMethod:String
},{
  timestamps:true
});


module.exports = mongoose.model("Donation", donationSchema);