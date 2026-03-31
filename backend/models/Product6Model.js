const mongoose = require("mongoose");

const product6Schema = new mongoose.Schema({

productName:String,
brand:String,
productType:String,
animalType:String,
price:Number,
stock:String,
weight:String,
quality:String,
manufactureDate:String,
expiryDate:String,
description:String,
image:String

})

module.exports = mongoose.model("Product6",product6Schema);