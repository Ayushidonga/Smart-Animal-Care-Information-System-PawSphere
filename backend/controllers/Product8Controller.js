const Product8 = require("../models/Product8Model");


// ADD PRODUCT
exports.addProduct = async(req,res)=>{

try{

const product = new Product8({

productName:req.body.productName,
brand:req.body.brand,
productType:req.body.productType,
animalType:req.body.animalType,
usageType:req.body.usageType,
price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,
manufactureDate:req.body.manufactureDate,
expiryDate:req.body.expiryDate,
safetyLevel:req.body.safetyLevel,
description:req.body.description,
image:req.file.filename

});

await product.save();

res.json({message:"Emergency Care Product Added Successfully"});

}catch(err){

console.log(err);
res.status(500).json({error:"Error adding product"});

}

};


// GET ALL PRODUCTS
exports.getAllProducts = async(req,res)=>{

try{

const products = await Product8.find();
res.json(products);

}catch(err){

console.log(err);
res.status(500).json({error:"Error fetching products"});

}

};


// UPDATE PRODUCT
exports.updateProduct = async(req,res)=>{

try{

const updateData = {

productName:req.body.productName,
brand:req.body.brand,
productType:req.body.productType,
animalType:req.body.animalType,
usageType:req.body.usageType,
price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,
manufactureDate:req.body.manufactureDate,
expiryDate:req.body.expiryDate,
safetyLevel:req.body.safetyLevel,
description:req.body.description

};

if(req.file){
updateData.image = req.file.filename;
}

await Product8.findByIdAndUpdate(req.params.id,updateData);

res.json({message:"Product Updated Successfully"});

}catch(err){

console.log(err);
res.status(500).json({error:"Error updating product"});

}

};


// DELETE PRODUCT
exports.deleteProduct = async(req,res)=>{

try{

await Product8.findByIdAndDelete(req.params.id);

res.json({message:"Product Deleted Successfully"});

}catch(err){

console.log(err);
res.status(500).json({error:"Error deleting product"});

}

};