const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

name:String,
mobile:String,
email:String,
city:String,
state:String,
pincode:String,
quantity:Number,
address:String,

productName:String,
productImage:String,
price:Number,
totalPrice:Number,

deliveryPerson:{
type:String,
default:"Not Assigned"
},

status:{
type:String,
default:"Pending"
}

},{timestamps:true});

module.exports = mongoose.model("Order",orderSchema);