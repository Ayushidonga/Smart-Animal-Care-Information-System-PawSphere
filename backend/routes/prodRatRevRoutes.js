const express = require("express");
const router = express.Router();

const controller = require("../controllers/prodRatRevController");


// ADD REVIEW
router.post("/add",controller.addReview);


// GET ALL REVIEWS
router.get("/all",controller.getReviews);


// DELETE
router.delete("/delete/:id",controller.deleteReview);

module.exports = router;