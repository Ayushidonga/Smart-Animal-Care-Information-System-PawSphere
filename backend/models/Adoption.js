const mongoose = require("mongoose");

const adoptionSchema = new mongoose.Schema({

  petName:{
    type:String,
    required:true
  },

  category:{
    type:String,
    required:true
  },

  age:{
    type:Number
  },

  price:{
    type:Number
  },

  image:{          // ⭐ ADD THIS
    type:String
  },

  fullName:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true
  },

  mobile:{
    type:String,
    required:true
  },

  city:{
    type:String
  },

  address:{
    type:String
  },

  experience:{
    type:String
  },

  homeType:{
    type:String
  },

  familyMembers:{
    type:String
  },

  reason:{
    type:String
  },

  status:{
    type:String,
    default:"Pending"
  },
  paymentStatus:{
  type:String,
  default:"Pending"
}

},{
  timestamps:true
});


module.exports = mongoose.model("Adoption",adoptionSchema);