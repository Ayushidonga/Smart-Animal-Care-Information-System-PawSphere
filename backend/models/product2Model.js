const mongoose = require("mongoose");

const product2Schema = new mongoose.Schema({

productName:String,
brand:String,
productType:String,

price:Number,
stock:String,
weight:String,
quality:String,

manufactureDate:String,
expiryDate:String,

description:String,
image:String

},{timestamps:true});

module.exports = mongoose.model("Product2",product2Schema);