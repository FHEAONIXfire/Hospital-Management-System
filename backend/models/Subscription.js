
const express = require("express");
const router = express.Router();

const Subscription = require("../models/Subscription");
const Clinic = require("../models/Clinic");

const plans = {
    Basic: 999,
    Premium: 2499,
    Enterprise: 4999
};
router.get("/plans", (req, res) => {
    res.status(200).json(plans);
});
router.post("/subscribe", async (req, res) => {
    try {
        const { clinicId, plan } = req.body;

        const clinic = await Clinic.findById(clinicId);

        if (!clinic || clinic.status !== "Approved") {
            return res.status(400).json({
                message: "Clinic must be approved first"
            });
        }

        if (!Object.hasOwn(plans, plan)) {
            return res.status(400).json({
                message: "Invalid subscription plan"
            });
        }

        const subscription = await Subscription.create({
            clinicId,
            plan,
            amount: plans[plan],
            status: "Pending"
        });

        res.status(201).json({
            message: "Subscription request created",
            subscription
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});
router.get("/", async (req, res) => {
    try {
        const subscriptions = await Subscription.find()
            .populate("clinicId");

        res.status(200).json(subscriptions);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
router.get("/clinic/:clinicId", async (req, res) => {
    try {
        const subscriptions = await Subscription.find({
            clinicId: req.params.clinicId
        });

        res.status(200).json(subscriptions);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

router.patch("/activate/:id", async (req, res) => {
    try {
        const startDate = new Date();

        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 30);

        const subscription =
            await Subscription.findOneAndUpdate(
                {
                    _id: req.params.id,
                    status: "Pending"
                },
                {
                    status: "Active",
                    startDate,
                    endDate
                },
                { new: true }
            );

        if (!subscription) {
            return res.status(404).json({
                message: "Pending subscription not found"
            });
        }

        res.status(200).json({
            message: "Subscription activated",
            subscription
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Cancel subscription
router.patch("/cancel/:id", async (req, res) => {
    try {
        const subscription =
            await Subscription.findByIdAndUpdate(
                req.params.id,
                { status: "Cancelled" },
                { new: true }
            );

        if (!subscription) {
            return res.status(404).json({
                message: "Subscription not found"
            });
        }

        res.status(200).json({
            message: "Subscription cancelled",
            subscription
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;
