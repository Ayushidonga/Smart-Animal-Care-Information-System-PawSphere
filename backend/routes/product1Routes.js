const router = require("express").Router();
const multer = require("multer");

const controller = require("../controllers/product1Controller");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "productuploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// CRUD ROUTES

router.post("/add", upload.single("image"), controller.addProduct);
router.get("/all", controller.getProducts);
router.delete("/delete/:id", controller.deleteProduct);
router.put("/update/:id", upload.single("image"), controller.updateProduct);

module.exports = router;