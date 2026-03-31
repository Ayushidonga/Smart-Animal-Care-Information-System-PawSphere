const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

productName:String,
brand:String,
price:Number,
stock:String,
weight:String,
quality:String,

manufactureDate:String,   // Add form wali date
expiryDate:String,        // Add form wali expiry date

description:String,
image:String

},{timestamps:true});

module.exports = mongoose.model("product1",productSchema);