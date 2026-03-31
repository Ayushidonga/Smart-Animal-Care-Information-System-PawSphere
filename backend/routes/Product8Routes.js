const express = require("express");
const router = express.Router();

const Product8Controller = require("../controllers/Product8Controller");

const multer = require("multer");


const storage = multer.diskStorage({

destination:function(req,file,cb){
cb(null,"productuploads");
},

filename:function(req,file,cb){
cb(null,Date.now()+"-"+file.originalname);
}

});

const upload = multer({storage:storage});


// ADD
router.post("/add",upload.single("image"),Product8Controller.addProduct);


// GET ALL
router.get("/all",Product8Controller.getAllProducts);


// UPDATE
router.put("/update/:id",upload.single("image"),Product8Controller.updateProduct);


// DELETE
router.delete("/delete/:id",Product8Controller.deleteProduct);


module.exports = router;