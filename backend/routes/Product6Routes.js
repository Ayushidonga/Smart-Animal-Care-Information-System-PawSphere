const express = require("express");
const router = express.Router();
const multer = require("multer");

const productController = require("../controllers/Product6Controller");


// IMAGE UPLOAD

const storage = multer.diskStorage({

destination:function(req,file,cb){
cb(null,"productuploads")
},

filename:function(req,file,cb){
cb(null,Date.now()+"-"+file.originalname)
}

})

const upload = multer({storage:storage})



// ROUTES

router.post("/add",upload.single("image"),productController.addProduct);

router.get("/all",productController.getAllProducts);

router.delete("/delete/:id",productController.deleteProduct);

router.put("/update/:id",upload.single("image"),productController.updateProduct);


module.exports = router;