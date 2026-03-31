const mongoose = require("mongoose");

const prodPaymentSchema = new mongoose.Schema({

productId:String,
productName:String,
productImage:String,

name:String,
mobile:String,
email:String,
city:String,
state:String,
pincode:String,
address:String,

quantity:Number,
totalPrice:Number,

paymentMethod:String,
paymentStatus:{
type:String,
default:"Paid"
},

createdAt:{
type:Date,
default:Date.now
}

});

module.exports = mongoose.model("prodPayment",prodPaymentSchema);