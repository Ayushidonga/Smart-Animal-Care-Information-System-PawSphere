const express = require("express");
const router = express.Router();

const paymentController = require("../controllers/prodPaymentController");

router.post("/save",paymentController.savePayment);

router.get("/all",paymentController.getAllPayments);

module.exports = router;