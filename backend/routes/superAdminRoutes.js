const express = require("express");
const router = express.Router();
const Clinic = require("../models/Clinic");
router.get("/pending", async (req, res) => {
    try {
        const clinics = await Clinic.find({
            status: "Pending"
        });

        res.status(200).json(clinics);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
router.patch("/approve/:id", async (req, res) => {
    try {
        const clinic = await Clinic.findOneAndUpdate(
            {
                _id: req.params.id,
                status: "Pending"
            },
            {
                status: "Approved",
                approvalDate: new Date()
            },
            { new: true }
        );

        if (!clinic) {
            return res.status(404).json({
                message: "Pending clinic not found"
            });
        }

        res.status(200).json({
            message: "Clinic approved successfully",
            clinic
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});
router.patch("/reject/:id", async (req, res) => {
    try {
        const clinic = await Clinic.findOneAndUpdate(
            {
                _id: req.params.id,
                status: "Pending"
            },
            {
                status: "Rejected"
            },
            { new: true }
        );

        if (!clinic) {
            return res.status(404).json({
                message: "Pending clinic not found"
            });
        }

        res.status(200).json({
            message: "Clinic rejected",
            clinic
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;