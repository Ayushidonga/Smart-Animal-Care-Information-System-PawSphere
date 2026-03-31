const mongoose = require("mongoose");

const Product3Schema = new mongoose.Schema({

productName:String,
brand:String,
toolType:String,

price:Number,
stock:String,
weight:String,
quality:String,

manufactureDate:String,
expiryDate:String,

description:String,
image:String

},{timestamps:true});

module.exports = mongoose.model("Product3All",Product3Schema);