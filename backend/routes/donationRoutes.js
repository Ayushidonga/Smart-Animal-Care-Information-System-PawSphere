const express = require("express");
const router = express.Router();
const controller = require("../controllers/donationController");

router.post("/add",controller.addDonation);
router.get("/",controller.getDonations);

module.exports = router;