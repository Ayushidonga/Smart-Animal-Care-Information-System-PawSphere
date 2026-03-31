const mongoose = require("mongoose");

const prodRatRevSchema = new mongoose.Schema({

rating:{
type:Number,
required:true
},

review:{
type:String,
required:true
},

date:{
type:String
},

createdAt:{
type:Date,
default:Date.now
}

});

module.exports = mongoose.model("ProdRatRev",prodRatRevSchema);