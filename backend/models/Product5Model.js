const mongoose = require("mongoose");

const product5Schema = new mongoose.Schema({

productName:String,
brand:String,
accessoryType:String,
price:Number,
stock:String,
weight:String,
quality:String,
manufactureDate:String,
warranty:String,
description:String,
image:String

})

module.exports = mongoose.model("Product5",product5Schema)