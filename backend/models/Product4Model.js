const mongoose = require("mongoose");

const Product4Schema = new mongoose.Schema({

productName:String,
brand:String,
deviceType:String,

price:Number,
stock:String,
weight:String,
quality:String,

manufactureDate:String,
warranty:String,

description:String,
image:String

},{timestamps:true});

module.exports = mongoose.model("Product4",Product4Schema);