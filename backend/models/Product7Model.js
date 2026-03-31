const mongoose = require("mongoose");

const product7Schema = new mongoose.Schema({

productName:String,
brand:String,
deviceType:String,
animalType:String,
connectivity:String,
powerSource:String,
price:Number,
stock:String,
weight:String,
quality:String,
manufactureDate:String,
warranty:String,
description:String,
image:String

})

module.exports = mongoose.model("Product7",product7Schema)