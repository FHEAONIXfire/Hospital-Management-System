const express = require("express");
const router = express.Router();
const Clinic = require("../models/clinic");
router.post("/register", async (req, res) => {
    try {
        const {
            clinicName,
            specialization,
            email,
            phone,
            address,
            city,
            pincode
        } = req.body;

        const clinic = await Clinic.create({
            clinicName,
            specialization,
            email,
            phone,
            address,
            city,
            pincode
        });

        res.status(201).json({
            message: "Clinic registered successfully",
            clinic
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});
router.get("/", async (req, res) => {
    try {
        const clinics = await Clinic.find();
        res.status(200).json(clinics);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;