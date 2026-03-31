const mongoose = require("mongoose");

const product8Schema = new mongoose.Schema({

productName:String,
brand:String,
productType:String,
animalType:String,
usageType:String,
price:Number,
stock:String,
weight:String,
quality:String,
manufactureDate:String,
expiryDate:String,
safetyLevel:String,
description:String,
image:String

});

module.exports = mongoose.model("Product8",product8Schema);