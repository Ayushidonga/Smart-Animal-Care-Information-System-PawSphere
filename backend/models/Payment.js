const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({

petId:{
type:String
},

petName:{
type:String
},

category:{
type:String
},

userName:{
type:String
},

email:{
type:String
},

mobile:{
type:String
},

amount:{
type:Number
},

method:{
type:String
},

rating:{
type:Number,
default:0
},

feedback:{
type:String,
default:""
},

status:{
type:String,
default:"Paid"
},

date:{
type:Date,
default:Date.now
}

},{timestamps:true})

module.exports = mongoose.model("payment",paymentSchema);