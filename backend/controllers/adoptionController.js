const Adoption = require("../models/Adoption");

exports.createAdoption = async (req,res)=>{
try{

const adoption = new Adoption(req.body);

await adoption.save();

res.status(201).json({
message:"Adoption request submitted",
adoption
});

}catch(error){
res.status(500).json({message:"Server Error"});
}
};


exports.getAllAdoptions = async (req,res)=>{
try{

const records = await Adoption.find().sort({createdAt:-1});

res.json(records);

}catch(error){
res.status(500).json({message:"Server Error"});
}
};


exports.updateStatus = async (req,res)=>{
try{

const {status} = req.body;

const record = await Adoption.findByIdAndUpdate(
req.params.id,
{status},
{new:true}
);

res.json(record);

}catch(error){
res.status(500).json({message:"Server Error"});
}
};
exports.getUserAdoptions = async (req,res)=>{
try{

const data = await Adoption.find({
mobile:req.params.mobile
}).sort({createdAt:-1});

res.json(data);

}catch(error){
res.status(500).json({message:"Server Error"});
}
};


exports.updateAdoption = async (req,res)=>{
try{

const updated = await Adoption.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(updated);

}catch(error){
res.status(500).json({message:"Server Error"});
}
};