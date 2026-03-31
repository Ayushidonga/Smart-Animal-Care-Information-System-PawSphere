const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// ================= STATIC UPLOAD FOLDER =================
app.use("/uploads", express.static("uploads"));


// ================= MongoDB Connection =================
mongoose.connect("mongodb://127.0.0.1:27017/major_project_sem6")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// ================= ADMIN ROUTES =================
const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);


// ================= PET ROUTES =================
const petRoutes = require("./routes/petRoutes");
app.use("/api/pets", petRoutes);


// ================= PETS CATEGORY ROUTES =================
const petsCategoryRoutes = require("./routes/petsCategoryRoutes");
app.use("/api/petscategory", petsCategoryRoutes);


// ================= USER ROUTES =================
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

const contactRoutes = require("./routes/contactRoutes");
app.use("/api/contact", contactRoutes);

const veterinarianRoutes = require("./routes/veterinarianRoutes");
app.use("/api/veterinarians", veterinarianRoutes);

const groomingRoutes = require("./routes/groomingRoutes");
app.use("/api/grooming", groomingRoutes);

const trainingRoutes = require("./routes/trainingRoutes");
app.use("/api/training", trainingRoutes);

const healthRoutes = require("./routes/healthRoutes");
app.use("/api/health", healthRoutes);

const nutrationRoutes = require("./routes/nutration");
app.use("/api/nutrition", nutrationRoutes);

const accessoryRoutes = require("./routes/accessory");
app.use("/api/accessories", accessoryRoutes);

const emergencyRoutes = require("./routes/emergency");
app.use("/api/emergency", emergencyRoutes);

const adoptionRoutes = require("./routes/adoptionRoutes");
app.use("/api/adoption",adoptionRoutes);

const paymentRoutes = require("./routes/paymentRoutes");
app.use("/api/payment",paymentRoutes);

const feedbackRoutes = require("./routes/feedbackRoutes");
app.use("/api/feedback", feedbackRoutes);


app.use("/productuploads",express.static("productuploads"))

const product1Routes = require("./routes/product1Routes")
app.use("/api/product1",product1Routes)

const product2Routes = require("./routes/product2Routes");
app.use("/api/product2",product2Routes);

const product3Routes = require("./routes/Product3Routes");
app.use("/api/product3",product3Routes);

const product4Routes = require("./routes/Product4Routes");
app.use("/api/product4",product4Routes);

const product5Routes = require("./routes/Product5Routes")
app.use("/api/product5",product5Routes)

const product6Routes = require("./routes/Product6Routes");
app.use("/api/product6",product6Routes);

const product7Routes = require("./routes/Product7Routes")
app.use("/api/product7",product7Routes)

const product8Routes = require("./routes/Product8Routes");
app.use("/api/product8",product8Routes);

const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders",orderRoutes);

const prodPaymentRoutes = require("./routes/prodPaymentRoutes");
app.use("/api/prodpayment",prodPaymentRoutes);

const prodRatRevRoutes = require("./routes/prodRatRevRoutes");
app.use("/api/prodratrev",prodRatRevRoutes);

const donationRoutes = require("./routes/donationRoutes");
app.use("/api/donations", donationRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});