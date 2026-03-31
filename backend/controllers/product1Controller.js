const Product = require("../models/product1Model");

// ADD PRODUCT

exports.addProduct = async (req, res) => {

try{

const newProduct = new Product({

productName:req.body.productName,
brand:req.body.brand,
price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,

manufactureDate:req.body.manufactureDate,
expiryDate:req.body.expiryDate,

description:req.body.description,
image:req.file.filename

});

await newProduct.save();

res.json({message:"Product Added Successfully"});

}catch(err){

res.status(500).json(err);

}

};



// GET PRODUCTS

exports.getProducts = async (req,res)=>{

try{

const products = await Product.find();

res.json(products);

}catch(err){

res.status(500).json(err);

}

};



// DELETE PRODUCT

exports.deleteProduct = async (req,res)=>{

try{

await Product.findByIdAndDelete(req.params.id);

res.json({message:"Product Deleted Successfully"});

}catch(err){

res.status(500).json(err);

}

};



// UPDATE PRODUCT

exports.updateProduct = async (req,res)=>{

try{

const updateData = {

productName:req.body.productName,
brand:req.body.brand,
price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,

manufactureDate:req.body.manufactureDate,
expiryDate:req.body.expiryDate,

description:req.body.description

};

if(req.file){
updateData.image = req.file.filename;
}

await Product.findByIdAndUpdate(req.params.id,updateData);

res.json({message:"Product Updated Successfully"});

}catch(err){

res.status(500).json(err);

}

};